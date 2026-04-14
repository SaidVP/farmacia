import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from './schemas/user.schema';
import { UpdateUserDto } from './dto/user.dto';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async findAll(page: number = 1, limit: number = 20, role?: string) {
    const filter: any = {};
    if (role) filter.role = role;

    const skip = (page - 1) * limit;
    const [users, total] = await Promise.all([
      this.userModel.find(filter).select('-password').sort({ createdAt: -1 }).skip(skip).limit(limit),
      this.userModel.countDocuments(filter),
    ]);

    return { data: users, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findById(id: string) {
    return this.userModel.findById(id).select('-password');
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    return this.userModel.findByIdAndUpdate(id, updateUserDto, { new: true }).select('-password');
  }

  async deactivate(id: string) {
    return this.userModel.findByIdAndUpdate(id, { isActive: false }, { new: true }).select('-password');
  }

  async addLoyaltyPoints(userId: string, points: number) {
    return this.userModel
      .findByIdAndUpdate(userId, { $inc: { loyaltyPoints: points } }, { new: true })
      .select('-password');
  }

  async redeemLoyaltyPoints(userId: string, points: number) {
    const user = await this.userModel.findById(userId);
    if (!user || user.loyaltyPoints < points) {
      throw new Error('Insufficient loyalty points');
    }
    return this.userModel
      .findByIdAndUpdate(userId, { $inc: { loyaltyPoints: -points } }, { new: true })
      .select('-password');
  }
}
