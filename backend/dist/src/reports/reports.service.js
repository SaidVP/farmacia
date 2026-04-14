"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReportsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const sale_schema_1 = require("../sales/schemas/sale.schema");
const product_schema_1 = require("../products/schemas/product.schema");
let ReportsService = class ReportsService {
    saleModel;
    productModel;
    constructor(saleModel, productModel) {
        this.saleModel = saleModel;
        this.productModel = productModel;
    }
    async getDashboard() {
        try {
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            const tomorrow = new Date(today);
            tomorrow.setDate(tomorrow.getDate() + 1);
            const [todaySales, totalProducts, lowStockProducts, expiringProducts, recentSales, topProducts,] = await Promise.allSettled([
                this.saleModel.aggregate([
                    { $match: { createdAt: { $gte: today, $lt: tomorrow }, status: sale_schema_1.SaleStatus.COMPLETED } },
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
                    .find({ status: sale_schema_1.SaleStatus.COMPLETED })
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
        }
        catch (error) {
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
    async getSalesReport(startDate, endDate) {
        const start = new Date(startDate);
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        const sales = await this.saleModel.aggregate([
            {
                $match: {
                    createdAt: { $gte: start, $lte: end },
                    status: sale_schema_1.SaleStatus.COMPLETED,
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
            { $match: { createdAt: { $gte: start, $lte: end }, status: sale_schema_1.SaleStatus.COMPLETED } },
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
    async getTopProducts(limit = 10, startDate, endDate) {
        const matchStage = { status: sale_schema_1.SaleStatus.COMPLETED };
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
    async getPaymentMethodStats(startDate, endDate) {
        const matchStage = { status: sale_schema_1.SaleStatus.COMPLETED };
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
};
exports.ReportsService = ReportsService;
exports.ReportsService = ReportsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(sale_schema_1.Sale.name)),
    __param(1, (0, mongoose_1.InjectModel)(product_schema_1.Product.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        mongoose_2.Model])
], ReportsService);
//# sourceMappingURL=reports.service.js.map