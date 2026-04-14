import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from '../users/schemas/user.schema';

@Injectable()
export class LoyaltyService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async getPoints(userId: string) {
    const user = await this.userModel.findById(userId).select('loyaltyPoints name email');
    return { loyaltyPoints: user?.loyaltyPoints || 0, equivalentValue: (user?.loyaltyPoints || 0) * 0.01 };
  }

  async addPoints(userId: string, points: number) {
    return this.userModel
      .findByIdAndUpdate(userId, { $inc: { loyaltyPoints: points } }, { new: true })
      .select('loyaltyPoints name email');
  }

  async redeemPoints(userId: string, points: number) {
    const user = await this.userModel.findById(userId);
    if (!user || user.loyaltyPoints < points) {
      throw new Error('Insufficient loyalty points');
    }
    return this.userModel
      .findByIdAndUpdate(userId, { $inc: { loyaltyPoints: -points } }, { new: true })
      .select('loyaltyPoints name email');
  }
}
