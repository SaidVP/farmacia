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
exports.PromotionsService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const promotion_schema_1 = require("./schemas/promotion.schema");
let PromotionsService = class PromotionsService {
    promotionModel;
    constructor(promotionModel) {
        this.promotionModel = promotionModel;
    }
    async create(dto) { return this.promotionModel.create(dto); }
    async findAll(activeOnly = false) {
        const filter = {};
        if (activeOnly) {
            const now = new Date();
            filter.isActive = true;
            filter.startDate = { $lte: now };
            filter.endDate = { $gte: now };
        }
        return this.promotionModel.find(filter).sort({ createdAt: -1 });
    }
    async findByCode(code) {
        const now = new Date();
        return this.promotionModel.findOne({
            code,
            isActive: true,
            startDate: { $lte: now },
            endDate: { $gte: now },
        });
    }
    async findOne(id) {
        const p = await this.promotionModel.findById(id);
        if (!p)
            throw new common_1.NotFoundException('Promotion not found');
        return p;
    }
    async update(id, dto) {
        const p = await this.promotionModel.findByIdAndUpdate(id, dto, { new: true });
        if (!p)
            throw new common_1.NotFoundException('Promotion not found');
        return p;
    }
    async remove(id) { return this.promotionModel.findByIdAndDelete(id); }
};
exports.PromotionsService = PromotionsService;
exports.PromotionsService = PromotionsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(promotion_schema_1.Promotion.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], PromotionsService);
//# sourceMappingURL=promotions.service.js.map