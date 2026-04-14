import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Supplier, SupplierDocument } from './schemas/supplier.schema';

@Injectable()
export class SuppliersService {
  constructor(@InjectModel(Supplier.name) private supplierModel: Model<SupplierDocument>) {}

  async create(dto: any) { return this.supplierModel.create(dto); }

  async findAll() { return this.supplierModel.find({ isActive: true }).sort({ name: 1 }); }

  async findOne(id: string) {
    const s = await this.supplierModel.findById(id);
    if (!s) throw new NotFoundException('Supplier not found');
    return s;
  }

  async update(id: string, dto: any) {
    const s = await this.supplierModel.findByIdAndUpdate(id, dto, { new: true });
    if (!s) throw new NotFoundException('Supplier not found');
    return s;
  }

  async remove(id: string) {
    return this.supplierModel.findByIdAndUpdate(id, { isActive: false });
  }
}
