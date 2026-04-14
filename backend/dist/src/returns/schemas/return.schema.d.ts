import { Document, Types } from 'mongoose';
export type ReturnDocument = Return & Document;
export declare enum ReturnStatus {
    PENDING = "pending",
    APPROVED = "approved",
    REJECTED = "rejected",
    COMPLETED = "completed"
}
declare class ReturnItem {
    product: Types.ObjectId;
    productName: string;
    quantity: number;
    unitPrice: number;
}
export declare class Return {
    sale: Types.ObjectId;
    client: Types.ObjectId;
    items: ReturnItem[];
    reason: string;
    status: ReturnStatus;
    refundAmount: number;
    processedBy: Types.ObjectId;
    notes: string;
}
export declare const ReturnSchema: import("mongoose").Schema<Return, import("mongoose").Model<Return, any, any, any, any, any, Return>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Return, Document<unknown, {}, Return, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Return & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    sale?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Return, Document<unknown, {}, Return, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Return & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    client?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Return, Document<unknown, {}, Return, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Return & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    items?: import("mongoose").SchemaDefinitionProperty<ReturnItem[], Return, Document<unknown, {}, Return, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Return & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    reason?: import("mongoose").SchemaDefinitionProperty<string, Return, Document<unknown, {}, Return, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Return & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    status?: import("mongoose").SchemaDefinitionProperty<ReturnStatus, Return, Document<unknown, {}, Return, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Return & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    refundAmount?: import("mongoose").SchemaDefinitionProperty<number, Return, Document<unknown, {}, Return, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Return & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    processedBy?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, Return, Document<unknown, {}, Return, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Return & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    notes?: import("mongoose").SchemaDefinitionProperty<string, Return, Document<unknown, {}, Return, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Return & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Return>;
export {};
