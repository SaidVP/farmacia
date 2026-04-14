import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Sale, SaleDocument, SaleStatus } from '../sales/schemas/sale.schema';
import { Product, ProductDocument } from '../products/schemas/product.schema';

@Injectable()
export class ReportsService {
  constructor(
    @InjectModel(Sale.name) private saleModel: Model<SaleDocument>,
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
  ) {}

  async getDashboard() {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);

      const [
        todaySales,
        totalProducts,
        lowStockProducts,
        expiringProducts,
        recentSales,
        topProducts,
      ] = await Promise.allSettled([
        this.saleModel.aggregate([
          { $match: { createdAt: { $gte: today, $lt: tomorrow }, status: SaleStatus.COMPLETED } },
          { $group: { _id: null, total: { $sum: '$total' }, count: { $sum: 1 } } },
        ]),
        this.productModel.countDocuments({ isActive: true }),
        this.productModel.countDocuments({ $expr: { $lte: ['$stock', '$minStock'] }, isActive: true }),
        this.productModel.countDocuments({
          expiryDate: {
            $lte: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
            $gte: new Date(),
          },
          isActive: true,
        }),
        this.saleModel
          .find({ status: SaleStatus.COMPLETED })
          .populate('client', 'name')
          .sort({ createdAt: -1 })
          .limit(5)
          .lean()
          .catch(() => []),
        this.productModel
          .find({ isActive: true })
          .sort({ soldCount: -1 })
          .limit(5)
          .populate('category', 'name')
          .lean()
          .catch(() => []),
      ]);

      return {
        todayRevenue: todaySales.status === 'fulfilled' ? (todaySales.value[0]?.total || 0) : 0,
        todaySalesCount: todaySales.status === 'fulfilled' ? (todaySales.value[0]?.count || 0) : 0,
        totalProducts: totalProducts.status === 'fulfilled' ? totalProducts.value : 0,
        lowStockProducts: lowStockProducts.status === 'fulfilled' ? lowStockProducts.value : 0,
        expiringProducts: expiringProducts.status === 'fulfilled' ? expiringProducts.value : 0,
        recentSales: recentSales.status === 'fulfilled' ? recentSales.value : [],
        topProducts: topProducts.status === 'fulfilled' ? topProducts.value : [],
      };
    } catch (error) {
      // Return safe defaults if something unexpected happens
      return {
        todayRevenue: 0,
        todaySalesCount: 0,
        totalProducts: 0,
        lowStockProducts: 0,
        expiringProducts: 0,
        recentSales: [],
        topProducts: [],
      };
    }
  }

  async getSalesReport(startDate: string, endDate: string) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999);

    const sales = await this.saleModel.aggregate([
      {
        $match: {
          createdAt: { $gte: start, $lte: end },
          status: SaleStatus.COMPLETED,
        },
      },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          totalRevenue: { $sum: '$total' },
          totalSales: { $sum: 1 },
          averageTicket: { $avg: '$total' },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    const totals = await this.saleModel.aggregate([
      { $match: { createdAt: { $gte: start, $lte: end }, status: SaleStatus.COMPLETED } },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$total' },
          totalSales: { $sum: 1 },
          totalTax: { $sum: '$tax' },
        },
      },
    ]);

    return { dailyData: sales, summary: totals[0] || {} };
  }

  async getTopProducts(limit: number = 10, startDate?: string, endDate?: string) {
    const matchStage: any = { status: SaleStatus.COMPLETED };
    if (startDate && endDate) {
      matchStage.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    return this.saleModel.aggregate([
      { $match: matchStage },
      { $unwind: '$items' },
      {
        $group: {
          _id: '$items.product',
          productName: { $first: '$items.productName' },
          totalQuantity: { $sum: '$items.quantity' },
          totalRevenue: { $sum: '$items.subtotal' },
        },
      },
      { $sort: { totalQuantity: -1 } },
      { $limit: limit },
    ]);
  }

  async getPaymentMethodStats(startDate?: string, endDate?: string) {
    const matchStage: any = { status: SaleStatus.COMPLETED };
    if (startDate && endDate) {
      matchStage.createdAt = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    return this.saleModel.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: '$paymentMethod',
          count: { $sum: 1 },
          total: { $sum: '$total' },
        },
      },
    ]);
  }
}
