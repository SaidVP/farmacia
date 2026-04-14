import { ReturnsService } from './returns.service';
export declare class ReturnsController {
    private readonly returnsService;
    constructor(returnsService: ReturnsService);
    create(dto: any): Promise<import("mongoose").Document<unknown, {}, import("./schemas/return.schema").ReturnDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/return.schema").Return & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findAll(page: number, limit: number): Promise<{
        data: (import("mongoose").Document<unknown, {}, import("./schemas/return.schema").ReturnDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/return.schema").Return & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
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
    approve(id: string, user: any): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/return.schema").ReturnDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/return.schema").Return & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    reject(id: string, user: any): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/return.schema").ReturnDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/return.schema").Return & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
