import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { InventoryMovement, InventoryMovementDocument } from './schemas/inventory-movement.schema';

interface CreateMovementDto {
  product: string;
  productName: string;
  type: string;
  quantity: number;
  previousStock: number;
  newStock: number;
  reason?: string;
  performedBy?: string;
  relatedSale?: string;
  lot?: string;
  supplier?: string;
}

@Injectable()
export class InventoryService {
  constructor(
    @InjectModel(InventoryMovement.name)
    private movementModel: Model<InventoryMovementDocument>,
  ) {}

  async createMovement(dto: CreateMovementDto): Promise<InventoryMovement> {
    return this.movementModel.create(dto);
  }

  async getMovements(productId?: string, page: number = 1, limit: number = 20) {
    const filter: any = {};
    if (productId) filter.product = productId;

    const skip = (page - 1) * limit;
    const [movements, total] = await Promise.all([
      this.movementModel
        .find(filter)
        .populate('product', 'name sku')
        .populate('performedBy', 'name email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      this.movementModel.countDocuments(filter),
    ]);

    return { data: movements, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async getProductHistory(productId: string) {
    return this.movementModel
      .find({ product: productId })
      .populate('performedBy', 'name email')
      .sort({ createdAt: -1 });
  }
}
