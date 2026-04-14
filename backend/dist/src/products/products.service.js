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
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const product_schema_1 = require("./schemas/product.schema");
let ProductsService = class ProductsService {
    productModel;
    constructor(productModel) {
        this.productModel = productModel;
    }
    async create(createProductDto) {
        try {
            const dto = { ...createProductDto };
            if (!dto.category)
                delete dto.category;
            if (!dto.supplier)
                delete dto.supplier;
            const product = await this.productModel.create(dto);
            return product.populate(['category', 'supplier']);
        }
        catch (error) {
            if (error.code === 11000) {
                throw new common_1.ConflictException('E11000 duplicate key error');
            }
            throw error;
        }
    }
    async findAll(query) {
        const { search, category, page = 1, limit = 20, sortBy = 'createdAt', sortOrder = 'desc' } = query;
        const filter = { isActive: true };
        if (search && search.trim())
            filter.$text = { $search: search.trim() };
        if (category && category.trim())
            filter.category = category.trim();
        const skip = (page - 1) * limit;
        const sort = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };
        try {
            const [products, total] = await Promise.all([
                this.productModel
                    .find(filter)
                    .populate('category', 'name slug icon color')
                    .populate('supplier', 'name')
                    .sort(sort)
                    .skip(skip)
                    .limit(limit),
                this.productModel.countDocuments(filter),
            ]);
            return {
                data: products,
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            };
        }
        catch (error) {
            if (error.name === 'CastError') {
                const [products, total] = await Promise.all([
                    this.productModel
                        .find(filter)
                        .sort(sort)
                        .skip(skip)
                        .limit(limit),
                    this.productModel.countDocuments(filter),
                ]);
                return {
                    data: products,
                    total,
                    page,
                    limit,
                    totalPages: Math.ceil(total / limit),
                };
            }
            throw error;
        }
    }
    async findOne(id) {
        try {
            const product = await this.productModel
                .findById(id)
                .populate('category', 'name slug icon color')
                .populate('supplier', 'name contact email')
                .populate('relatedProducts', 'name price images stock');
            if (!product)
                throw new common_1.NotFoundException(`Product #${id} not found`);
            return product;
        }
        catch (error) {
            if (error.name === 'CastError') {
                const product = await this.productModel.findById(id);
                if (!product)
                    throw new common_1.NotFoundException(`Product #${id} not found`);
                return product;
            }
            throw error;
        }
    }
    async update(id, updateProductDto) {
        try {
            const product = await this.productModel.findByIdAndUpdate(id, updateProductDto, { new: true });
            if (!product)
                throw new common_1.NotFoundException(`Product #${id} not found`);
            return product;
        }
        catch (error) {
            if (error.code === 11000) {
                throw new common_1.ConflictException('E11000 duplicate key error');
            }
            throw error;
        }
    }
    async remove(id) {
        const product = await this.productModel.findByIdAndUpdate(id, { isActive: false });
        if (!product)
            throw new common_1.NotFoundException(`Product #${id} not found`);
    }
    async getLowStock(threshold) {
        return this.productModel
            .find({
            $expr: { $lte: ['$stock', '$minStock'] },
            isActive: true,
        })
            .populate('category', 'name')
            .sort({ stock: 1 });
    }
    async getExpiringSoon(days = 30) {
        const futureDate = new Date();
        futureDate.setDate(futureDate.getDate() + days);
        return this.productModel
            .find({
            expiryDate: { $lte: futureDate, $gte: new Date() },
            isActive: true,
        })
            .populate('category', 'name')
            .sort({ expiryDate: 1 });
    }
    async getRelated(productId, limit = 6) {
        const product = await this.productModel.findById(productId);
        if (!product)
            throw new common_1.NotFoundException('Product not found');
        return this.productModel
            .find({
            category: product.category,
            _id: { $ne: productId },
            isActive: true,
            stock: { $gt: 0 },
        })
            .limit(limit)
            .populate('category', 'name');
    }
    async getTopSelling(limit = 10) {
        return this.productModel
            .find({ isActive: true })
            .sort({ soldCount: -1 })
            .limit(limit)
            .populate('category', 'name');
    }
    async adjustStock(productId, quantity) {
        const product = await this.productModel.findByIdAndUpdate(productId, { $inc: { stock: quantity } }, { new: true });
        if (!product)
            throw new common_1.NotFoundException('Product not found');
        return product;
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(product_schema_1.Product.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], ProductsService);
//# sourceMappingURL=products.service.js.map