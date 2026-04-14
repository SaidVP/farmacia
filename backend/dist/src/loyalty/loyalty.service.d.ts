import { Model } from 'mongoose';
import { User, UserDocument } from '../users/schemas/user.schema';
export declare class LoyaltyService {
    private userModel;
    constructor(userModel: Model<UserDocument>);
    getPoints(userId: string): Promise<{
        loyaltyPoints: number;
        equivalentValue: number;
    }>;
    addPoints(userId: string, points: number): Promise<(import("mongoose").Document<unknown, {}, UserDocument, {}, import("mongoose").DefaultSchemaOptions> & User & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    redeemPoints(userId: string, points: number): Promise<(import("mongoose").Document<unknown, {}, UserDocument, {}, import("mongoose").DefaultSchemaOptions> & User & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
