import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Notification, NotificationDocument, NotificationType } from './schemas/notification.schema';

@Injectable()
export class NotificationsService {
  constructor(
    @InjectModel(Notification.name) private notificationModel: Model<NotificationDocument>,
  ) {}

  async create(dto: {
    user?: string;
    type: NotificationType;
    title: string;
    message: string;
    link?: string;
    metadata?: any;
  }) {
    return this.notificationModel.create(dto);
  }

  async getForUser(userId: string, unreadOnly: boolean = false) {
    const filter: any = { $or: [{ user: userId }, { user: null }] };
    if (unreadOnly) filter.isRead = false;

    return this.notificationModel.find(filter).sort({ createdAt: -1 }).limit(50);
  }

  async markAsRead(id: string) {
    return this.notificationModel.findByIdAndUpdate(id, { isRead: true }, { new: true });
  }

  async markAllAsRead(userId: string) {
    return this.notificationModel.updateMany({ user: userId, isRead: false }, { isRead: true });
  }

  async getUnreadCount(userId: string) {
    return this.notificationModel.countDocuments({
      $or: [{ user: userId }, { user: null }],
      isRead: false,
    });
  }
}
