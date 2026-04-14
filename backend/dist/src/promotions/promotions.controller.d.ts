import { PromotionsService } from './promotions.service';
export declare class PromotionsController {
    private readonly promotionsService;
    constructor(promotionsService: PromotionsService);
    findAll(active: string): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/promotion.schema").PromotionDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/promotion.schema").Promotion & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    validateCode(code: string): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/promotion.schema").PromotionDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/promotion.schema").Promotion & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    create(dto: any): Promise<import("mongoose").Document<unknown, {}, import("./schemas/promotion.schema").PromotionDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/promotion.schema").Promotion & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, dto: any): Promise<import("mongoose").Document<unknown, {}, import("./schemas/promotion.schema").PromotionDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/promotion.schema").Promotion & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(id: string): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/promotion.schema").PromotionDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/promotion.schema").Promotion & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
