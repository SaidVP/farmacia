import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type PromotionDocument = Promotion & Document;

export enum PromotionType {
  PERCENT = 'percent',
  FIXED = 'fixed',
  BUY_X_GET_Y = 'buy_x_get_y',
}

@Schema({ timestamps: true })
export class Promotion {
  @Prop({ required: true })
  name: string;

  @Prop()
  description: string;

  @Prop({ type: String, enum: PromotionType, default: PromotionType.PERCENT })
  type: PromotionType;

  @Prop({ required: true })
  value: number;

  @Prop({ type: [{ type: Types.ObjectId, ref: 'Product' }] })
  applicableProducts: Types.ObjectId[];

  @Prop({ type: [{ type: Types.ObjectId, ref: 'Category' }] })
  applicableCategories: Types.ObjectId[];

  @Prop({ required: true })
  startDate: Date;

  @Prop({ required: true })
  endDate: Date;

  @Prop({ default: 0 })
  minPurchaseAmount: number;

  @Prop({ default: true })
  isActive: boolean;

  @Prop({ default: 0 })
  usageCount: number;

  @Prop()
  maxUsageCount: number;

  @Prop()
  code: string;
}

export const PromotionSchema = SchemaFactory.createForClass(Promotion);
