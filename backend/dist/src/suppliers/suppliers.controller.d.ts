import { SuppliersService } from './suppliers.service';
export declare class SuppliersController {
    private readonly suppliersService;
    constructor(suppliersService: SuppliersService);
    findAll(): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/supplier.schema").SupplierDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/supplier.schema").Supplier & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
    create(dto: any): Promise<import("mongoose").Document<unknown, {}, import("./schemas/supplier.schema").SupplierDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/supplier.schema").Supplier & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    findOne(id: string): Promise<import("mongoose").Document<unknown, {}, import("./schemas/supplier.schema").SupplierDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/supplier.schema").Supplier & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    update(id: string, dto: any): Promise<import("mongoose").Document<unknown, {}, import("./schemas/supplier.schema").SupplierDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/supplier.schema").Supplier & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }>;
    remove(id: string): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/supplier.schema").SupplierDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/supplier.schema").Supplier & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
