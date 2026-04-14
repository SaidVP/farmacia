import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Sale, SaleDocument, SaleStatus } from './schemas/sale.schema';
import { CreateSaleDto } from './dto/sale.dto';
import { ProductsService } from '../products/products.service';
import { InventoryService } from '../inventory/inventory.service';
import { MovementType } from '../inventory/schemas/inventory-movement.schema';

@Injectable()
export class SalesService {
  constructor(
    @InjectModel(Sale.name) private saleModel: Model<SaleDocument>,
    private productsService: ProductsService,
    private inventoryService: InventoryService,
  ) {}

  async create(createSaleDto: CreateSaleDto, sellerId: string): Promise<Sale> {
    const { items, client, paymentMethod, promotionCode, loyaltyPointsToUse = 0, notes } = createSaleDto;

    // Build sale items with current prices
    let subtotal = 0;
    const saleItems: any[] = [];

    for (const item of items) {
      const product = await this.productsService.findOne(item.product);

      if (product['stock'] < item.quantity) {
        throw new BadRequestException(`Insufficient stock for product: ${product['name']}`);
      }

      const unitPrice = product['price'] * (1 - product['discountPercent'] / 100);
      const subtotalItem = unitPrice * item.quantity;
      subtotal += subtotalItem;

      saleItems.push({
        product: item.product,
        productName: product['name'],
        quantity: item.quantity,
        unitPrice,
        discount: product['discountPercent'],
        subtotal: subtotalItem,
      });
    }

    // Loyalty points discount (1 point = $0.01)
    const loyaltyDiscount = loyaltyPointsToUse * 0.01;
    const discountAmount = loyaltyDiscount;
    const tax = (subtotal - discountAmount) * 0.12; // 12% tax
    const total = subtotal - discountAmount + tax;

    // Generate invoice number
    const invoiceNumber = `INV-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    // Calculate loyalty points earned (1 point per $1 spent)
    const loyaltyPointsEarned = Math.floor(total);

    const sale = await this.saleModel.create({
      client,
      seller: sellerId,
      items: saleItems,
      subtotal,
      discountAmount,
      tax,
      total,
      paymentMethod,
      invoiceNumber,
      loyaltyPointsEarned,
      loyaltyPointsUsed: loyaltyPointsToUse,
      notes,
      status: SaleStatus.COMPLETED,
    });

    // Update stock for each item
    for (const item of items) {
      const product = await this.productsService.findOne(item.product);
      await this.productsService.adjustStock(item.product, -item.quantity);
      await this.productsService.update(item.product, {
        soldCount: (product['soldCount'] || 0) + item.quantity,
      } as any);

      // Record inventory movement
      await this.inventoryService.createMovement({
        product: item.product,
        productName: product['name'],
        type: MovementType.OUT,
        quantity: item.quantity,
        previousStock: product['stock'],
        newStock: product['stock'] - item.quantity,
        reason: `Sale ${invoiceNumber}`,
        performedBy: sellerId,
        relatedSale: (sale as any)._id.toString(),
      });
    }

    return this.saleModel
      .findById((sale as any)._id)
      .populate('client', 'name email')
      .populate('seller', 'name email')
      .populate('items.product', 'name sku') as unknown as Promise<Sale>;
  }

  async findAll(page: number = 1, limit: number = 20, startDate?: string, endDate?: string) {
    const filter: any = {};
    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate);
      if (endDate) filter.createdAt.$lte = new Date(endDate);
    }

    const skip = (page - 1) * limit;
    const [sales, total] = await Promise.all([
      this.saleModel
        .find(filter)
        .populate('client', 'name email')
        .populate('seller', 'name email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      this.saleModel.countDocuments(filter),
    ]);

    return { data: sales, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id: string): Promise<Sale> {
    const sale = await this.saleModel
      .findById(id)
      .populate('client', 'name email phone')
      .populate('seller', 'name email')
      .populate('items.product', 'name sku images');

    if (!sale) throw new NotFoundException(`Sale #${id} not found`);
    return sale;
  }

  async cancel(id: string, userId: string): Promise<Sale> {
    const sale = await this.saleModel.findById(id);
    if (!sale) throw new NotFoundException(`Sale #${id} not found`);
    if (sale.status === SaleStatus.CANCELLED) {
      throw new BadRequestException('Sale is already cancelled');
    }

    // Restore stock
    for (const item of sale.items) {
      await this.productsService.adjustStock(item.product.toString(), item.quantity);
    }

    return this.saleModel.findByIdAndUpdate(id, { status: SaleStatus.CANCELLED }, { new: true }) as unknown as Promise<Sale>;
  }

  async getDailySummary(date?: string) {
    const targetDate = date ? new Date(date) : new Date();
    const startOfDay = new Date(targetDate);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(targetDate);
    endOfDay.setHours(23, 59, 59, 999);

    const sales = await this.saleModel.find({
      createdAt: { $gte: startOfDay, $lte: endOfDay },
      status: SaleStatus.COMPLETED,
    });

    return {
      totalSales: sales.length,
      totalRevenue: sales.reduce((sum, s) => sum + s.total, 0),
      totalTax: sales.reduce((sum, s) => sum + s.tax, 0),
      date: startOfDay,
    };
  }
}
