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
exports.ReturnsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const return_schema_1 = require("./schemas/return.schema");
const products_service_1 = require("../products/products.service");
let ReturnsService = class ReturnsService {
    returnModel;
    productsService;
    constructor(returnModel, productsService) {
        this.returnModel = returnModel;
        this.productsService = productsService;
    }
    async create(dto) {
        return this.returnModel.create(dto);
    }
    async findAll(page = 1, limit = 20) {
        const skip = (page - 1) * limit;
        const [returns, total] = await Promise.all([
            this.returnModel
                .find()
                .populate('sale')
                .populate('client', 'name email')
                .populate('processedBy', 'name')
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(limit),
            this.returnModel.countDocuments(),
        ]);
        return { data: returns, total, page, limit };
    }
    async approve(id, processedBy) {
        const returnDoc = await this.returnModel.findById(id);
        if (!returnDoc)
            throw new common_1.NotFoundException('Return not found');
        for (const item of returnDoc.items) {
            await this.productsService.adjustStock(item.product.toString(), item.quantity);
        }
        const refundAmount = returnDoc.items.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0);
        return this.returnModel.findByIdAndUpdate(id, { status: return_schema_1.ReturnStatus.APPROVED, refundAmount, processedBy }, { new: true });
    }
    async reject(id, processedBy) {
        return this.returnModel.findByIdAndUpdate(id, { status: return_schema_1.ReturnStatus.REJECTED, processedBy }, { new: true });
    }
};
exports.ReturnsService = ReturnsService;
exports.ReturnsService = ReturnsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(return_schema_1.Return.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        products_service_1.ProductsService])
], ReturnsService);
//# sourceMappingURL=returns.service.js.map