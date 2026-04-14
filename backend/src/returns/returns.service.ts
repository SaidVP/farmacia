import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Return, ReturnDocument, ReturnStatus } from './schemas/return.schema';
import { ProductsService } from '../products/products.service';

@Injectable()
export class ReturnsService {
  constructor(
    @InjectModel(Return.name) private returnModel: Model<ReturnDocument>,
    private productsService: ProductsService,
  ) {}

  async create(dto: any) {
    return this.returnModel.create(dto);
  }

  async findAll(page: number = 1, limit: number = 20) {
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

  async approve(id: string, processedBy: string) {
    const returnDoc = await this.returnModel.findById(id);
    if (!returnDoc) throw new NotFoundException('Return not found');

    // Restore stock
    for (const item of returnDoc.items) {
      await this.productsService.adjustStock(item.product.toString(), item.quantity);
    }

    const refundAmount = returnDoc.items.reduce((sum, i) => sum + i.quantity * i.unitPrice, 0);

    return this.returnModel.findByIdAndUpdate(
      id,
      { status: ReturnStatus.APPROVED, refundAmount, processedBy },
      { new: true },
    );
  }

  async reject(id: string, processedBy: string) {
    return this.returnModel.findByIdAndUpdate(
      id,
      { status: ReturnStatus.REJECTED, processedBy },
      { new: true },
    );
  }
}
