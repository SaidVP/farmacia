import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type ProductDocument = Product & Document;

@Schema({ timestamps: true })
export class Product {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true })
  sku: string;

  @Prop()
  description: string;

  @Prop({ type: Types.ObjectId, ref: 'Category' })
  category: Types.ObjectId;

  @Prop({ type: Types.ObjectId, ref: 'Supplier' })
  supplier: Types.ObjectId;

  @Prop({ required: true, min: 0 })
  price: number;

  @Prop({ required: true, min: 0 })
  cost: number;

  @Prop({ default: 0 })
  stock: number;

  @Prop({ default: 5 })
  minStock: number;

  @Prop()
  expiryDate: Date;

  @Prop()
  lot: string;

  @Prop([String])
  images: string[];

  @Prop({ default: 0, min: 0, max: 100 })
  discountPercent: number;

  @Prop({ default: true })
  requiresPrescription: boolean;

  @Prop({ default: true })
  isActive: boolean;

  @Prop({ default: 0 })
  soldCount: number;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'Product' }] })
  relatedProducts: Types.ObjectId[];

  @Prop()
  barcode: string;

  @Prop({ type: Object })
  specifications: Record<string, any>;
}

export const ProductSchema = SchemaFactory.createForClass(Product);

// Indexes for performance
ProductSchema.index({ name: 'text', description: 'text', sku: 'text' });
ProductSchema.index({ category: 1 });
ProductSchema.index({ expiryDate: 1 });
ProductSchema.index({ stock: 1 });
