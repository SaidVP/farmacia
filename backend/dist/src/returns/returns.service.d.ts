import { Model } from 'mongoose';
import { Return, ReturnDocument } from './schemas/return.schema';
import { ProductsService } from '../products/products.service';
export declare class ReturnsService {
    private returnModel;
    private productsService;
    constructor(returnModel: Model<ReturnDocument>, productsService: ProductsService);
    create(dto: any): Promise<import("mongoose").Document<unknown, {}, ReturnDocument, {}, import("mongoose").DefaultSchemaOptions> & Return & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(page?: number, limit?: number): Promise<{
        data: (import("mongoose").Document<unknown, {}, ReturnDocument, {}, import("mongoose").DefaultSchemaOptions> & Return & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    approve(id: string, processedBy: string): Promise<(import("mongoose").Document<unknown, {}, ReturnDocument, {}, import("mongoose").DefaultSchemaOptions> & Return & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    reject(id: string, processedBy: string): Promise<(import("mongoose").Document<unknown, {}, ReturnDocument, {}, import("mongoose").DefaultSchemaOptions> & Return & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
