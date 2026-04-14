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
exports.SalesService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const sale_schema_1 = require("./schemas/sale.schema");
const products_service_1 = require("../products/products.service");
const inventory_service_1 = require("../inventory/inventory.service");
const inventory_movement_schema_1 = require("../inventory/schemas/inventory-movement.schema");
let SalesService = class SalesService {
    saleModel;
    productsService;
    inventoryService;
    constructor(saleModel, productsService, inventoryService) {
        this.saleModel = saleModel;
        this.productsService = productsService;
        this.inventoryService = inventoryService;
    }
    async create(createSaleDto, sellerId) {
        const { items, client, paymentMethod, promotionCode, loyaltyPointsToUse = 0, notes } = createSaleDto;
        let subtotal = 0;
        const saleItems = [];
        for (const item of items) {
            const product = await this.productsService.findOne(item.product);
            if (product['stock'] < item.quantity) {
                throw new common_1.BadRequestException(`Insufficient stock for product: ${product['name']}`);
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
        const loyaltyDiscount = loyaltyPointsToUse * 0.01;
        const discountAmount = loyaltyDiscount;
        const tax = (subtotal - discountAmount) * 0.12;
        const total = subtotal - discountAmount + tax;
        const invoiceNumber = `INV-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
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
            status: sale_schema_1.SaleStatus.COMPLETED,
        });
        for (const item of items) {
            const product = await this.productsService.findOne(item.product);
            await this.productsService.adjustStock(item.product, -item.quantity);
            await this.productsService.update(item.product, {
                soldCount: (product['soldCount'] || 0) + item.quantity,
            });
            await this.inventoryService.createMovement({
                product: item.product,
                productName: product['name'],
                type: inventory_movement_schema_1.MovementType.OUT,
                quantity: item.quantity,
                previousStock: product['stock'],
                newStock: product['stock'] - item.quantity,
                reason: `Sale ${invoiceNumber}`,
                performedBy: sellerId,
                relatedSale: sale._id.toString(),
            });
        }
        return this.saleModel
            .findById(sale._id)
            .populate('client', 'name email')
            .populate('seller', 'name email')
            .populate('items.product', 'name sku');
    }
    async findAll(page = 1, limit = 20, startDate, endDate) {
        const filter = {};
        if (startDate || endDate) {
            filter.createdAt = {};
            if (startDate)
                filter.createdAt.$gte = new Date(startDate);
            if (endDate)
                filter.createdAt.$lte = new Date(endDate);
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
    async findOne(id) {
        const sale = await this.saleModel
            .findById(id)
            .populate('client', 'name email phone')
            .populate('seller', 'name email')
            .populate('items.product', 'name sku images');
        if (!sale)
            throw new common_1.NotFoundException(`Sale #${id} not found`);
        return sale;
    }
    async cancel(id, userId) {
        const sale = await this.saleModel.findById(id);
        if (!sale)
            throw new common_1.NotFoundException(`Sale #${id} not found`);
        if (sale.status === sale_schema_1.SaleStatus.CANCELLED) {
            throw new common_1.BadRequestException('Sale is already cancelled');
        }
        for (const item of sale.items) {
            await this.productsService.adjustStock(item.product.toString(), item.quantity);
        }
        return this.saleModel.findByIdAndUpdate(id, { status: sale_schema_1.SaleStatus.CANCELLED }, { new: true });
    }
    async getDailySummary(date) {
        const targetDate = date ? new Date(date) : new Date();
        const startOfDay = new Date(targetDate);
        startOfDay.setHours(0, 0, 0, 0);
        const endOfDay = new Date(targetDate);
        endOfDay.setHours(23, 59, 59, 999);
        const sales = await this.saleModel.find({
            createdAt: { $gte: startOfDay, $lte: endOfDay },
            status: sale_schema_1.SaleStatus.COMPLETED,
        });
        return {
            totalSales: sales.length,
            totalRevenue: sales.reduce((sum, s) => sum + s.total, 0),
            totalTax: sales.reduce((sum, s) => sum + s.tax, 0),
            date: startOfDay,
        };
    }
};
exports.SalesService = SalesService;
exports.SalesService = SalesService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(sale_schema_1.Sale.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        products_service_1.ProductsService,
        inventory_service_1.InventoryService])
], SalesService);
//# sourceMappingURL=sales.service.js.map