import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Promotion, PromotionDocument } from './schemas/promotion.schema';

@Injectable()
export class PromotionsService {
  constructor(@InjectModel(Promotion.name) private promotionModel: Model<PromotionDocument>) {}

  async create(dto: any) { return this.promotionModel.create(dto); }

  async findAll(activeOnly: boolean = false) {
    const filter: any = {};
    if (activeOnly) {
      const now = new Date();
      filter.isActive = true;
      filter.startDate = { $lte: now };
      filter.endDate = { $gte: now };
    }
    return this.promotionModel.find(filter).sort({ createdAt: -1 });
  }

  async findByCode(code: string) {
    const now = new Date();
    return this.promotionModel.findOne({
      code,
      isActive: true,
      startDate: { $lte: now },
      endDate: { $gte: now },
    });
  }

  async findOne(id: string) {
    const p = await this.promotionModel.findById(id);
    if (!p) throw new NotFoundException('Promotion not found');
    return p;
  }

  async update(id: string, dto: any) {
    const p = await this.promotionModel.findByIdAndUpdate(id, dto, { new: true });
    if (!p) throw new NotFoundException('Promotion not found');
    return p;
  }

  async remove(id: string) { return this.promotionModel.findByIdAndDelete(id); }
}
