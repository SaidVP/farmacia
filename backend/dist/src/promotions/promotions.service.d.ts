import { Model } from 'mongoose';
import { Promotion, PromotionDocument } from './schemas/promotion.schema';
export declare class PromotionsService {
    private promotionModel;
    constructor(promotionModel: Model<PromotionDocument>);
    create(dto: any): Promise<import("mongoose").Document<unknown, {}, PromotionDocument, {}, import("mongoose").DefaultSchemaOptions> & Promotion & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(activeOnly?: boolean): Promise<(import("mongoose").Document<unknown, {}, PromotionDocument, {}, import("mongoose").DefaultSchemaOptions> & Promotion & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    findByCode(code: string): Promise<(import("mongoose").Document<unknown, {}, PromotionDocument, {}, import("mongoose").DefaultSchemaOptions> & Promotion & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, PromotionDocument, {}, import("mongoose").DefaultSchemaOptions> & Promotion & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, dto: any): Promise<import("mongoose").Document<unknown, {}, PromotionDocument, {}, import("mongoose").DefaultSchemaOptions> & Promotion & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(id: string): Promise<(import("mongoose").Document<unknown, {}, PromotionDocument, {}, import("mongoose").DefaultSchemaOptions> & Promotion & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
