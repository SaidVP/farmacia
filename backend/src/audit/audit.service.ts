import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AuditLog, AuditLogDocument } from './schemas/audit-log.schema';

@Injectable()
export class AuditService {
  constructor(
    @InjectModel(AuditLog.name) private auditModel: Model<AuditLogDocument>,
  ) {}

  async log(dto: {
    user?: string;
    userName?: string;
    action: string;
    resource: string;
    resourceId?: string;
    previousData?: any;
    newData?: any;
    ip?: string;
    userAgent?: string;
    success?: boolean;
  }) {
    return this.auditModel.create({ success: true, ...dto });
  }

  async getAll(page: number = 1, limit: number = 50) {
    const skip = (page - 1) * limit;
    const [logs, total] = await Promise.all([
      this.auditModel
        .find()
        .populate('user', 'name email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      this.auditModel.countDocuments(),
    ]);
    return { data: logs, total, page, limit };
  }
}
