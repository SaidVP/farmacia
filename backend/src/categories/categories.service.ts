import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Category, CategoryDocument } from './schemas/category.schema';

@Injectable()
export class CategoriesService {
  constructor(@InjectModel(Category.name) private categoryModel: Model<CategoryDocument>) {}

  async create(dto: { name: string; slug: string; description?: string; icon?: string; color?: string }) {
    return this.categoryModel.create(dto);
  }

  async findAll() {
    return this.categoryModel.find({ isActive: true }).sort({ name: 1 });
  }

  async findOne(id: string) {
    const cat = await this.categoryModel.findById(id);
    if (!cat) throw new NotFoundException('Category not found');
    return cat;
  }

  async update(id: string, dto: any) {
    const cat = await this.categoryModel.findByIdAndUpdate(id, dto, { new: true });
    if (!cat) throw new NotFoundException('Category not found');
    return cat;
  }

  async remove(id: string) {
    return this.categoryModel.findByIdAndUpdate(id, { isActive: false });
  }
}
