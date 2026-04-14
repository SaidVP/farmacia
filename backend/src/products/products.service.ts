import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument } from './schemas/product.schema';
import { CreateProductDto, UpdateProductDto, ProductQueryDto } from './dto/product.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectModel(Product.name) private productModel: Model<ProductDocument>,
  ) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    try {
      // Sanitize empty string refs to undefined
      const dto = { ...createProductDto };
      if (!dto.category) delete dto.category;
      if (!dto.supplier) delete dto.supplier;
      const product = await this.productModel.create(dto);
      return product.populate(['category', 'supplier']);
    } catch (error: any) {
      if (error.code === 11000) {
        throw new ConflictException('E11000 duplicate key error');
      }
      throw error;
    }
  }

  async findAll(query: ProductQueryDto) {
    const { search, category, page = 1, limit = 20, sortBy = 'createdAt', sortOrder = 'desc' } = query;

    const filter: any = { isActive: true };
    if (search && search.trim()) filter.$text = { $search: search.trim() };
    if (category && category.trim()) filter.category = category.trim();

    const skip = (page - 1) * limit;
    const sort: any = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };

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
    } catch (error: any) {
      // Handle CastError from invalid ObjectId refs (e.g. empty string category)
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

  async findOne(id: string): Promise<Product> {
    try {
      const product = await this.productModel
        .findById(id)
        .populate('category', 'name slug icon color')
        .populate('supplier', 'name contact email')
        .populate('relatedProducts', 'name price images stock');

      if (!product) throw new NotFoundException(`Product #${id} not found`);
      return product;
    } catch (error: any) {
      if (error.name === 'CastError') {
        const product = await this.productModel.findById(id);
        if (!product) throw new NotFoundException(`Product #${id} not found`);
        return product;
      }
      throw error;
    }
  }

  async update(id: string, updateProductDto: UpdateProductDto): Promise<Product> {
    try {
      const product = await this.productModel.findByIdAndUpdate(id, updateProductDto, { new: true });
      if (!product) throw new NotFoundException(`Product #${id} not found`);
      return product;
    } catch (error: any) {
      if (error.code === 11000) {
        throw new ConflictException('E11000 duplicate key error');
      }
      throw error;
    }
  }

  async remove(id: string): Promise<void> {
    const product = await this.productModel.findByIdAndUpdate(id, { isActive: false });
    if (!product) throw new NotFoundException(`Product #${id} not found`);
  }

  async getLowStock(threshold?: number): Promise<Product[]> {
    return this.productModel
      .find({
        $expr: { $lte: ['$stock', '$minStock'] },
        isActive: true,
      })
      .populate('category', 'name')
      .sort({ stock: 1 });
  }

  async getExpiringSoon(days: number = 30): Promise<Product[]> {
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

  async getRelated(productId: string, limit: number = 6): Promise<Product[]> {
    const product = await this.productModel.findById(productId);
    if (!product) throw new NotFoundException('Product not found');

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

  async getTopSelling(limit: number = 10): Promise<Product[]> {
    return this.productModel
      .find({ isActive: true })
      .sort({ soldCount: -1 })
      .limit(limit)
      .populate('category', 'name');
  }

  async adjustStock(productId: string, quantity: number): Promise<Product> {
    const product = await this.productModel.findByIdAndUpdate(
      productId,
      { $inc: { stock: quantity } },
      { new: true },
    );
    if (!product) throw new NotFoundException('Product not found');
    return product;
  }
}
