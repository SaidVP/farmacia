import { Document } from 'mongoose';
export type SupplierDocument = Supplier & Document;
export declare class Supplier {
    name: string;
    contactName: string;
    email: string;
    phone: string;
    address: string;
    taxId: string;
    isActive: boolean;
    notes: string;
}
export declare const SupplierSchema: import("mongoose").Schema<Supplier, import("mongoose").Model<Supplier, any, any, any, any, any, Supplier>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Supplier, Document<unknown, {}, Supplier, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Supplier & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    name?: import("mongoose").SchemaDefinitionProperty<string, Supplier, Document<unknown, {}, Supplier, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Supplier & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    contactName?: import("mongoose").SchemaDefinitionProperty<string, Supplier, Document<unknown, {}, Supplier, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Supplier & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    email?: import("mongoose").SchemaDefinitionProperty<string, Supplier, Document<unknown, {}, Supplier, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Supplier & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    phone?: import("mongoose").SchemaDefinitionProperty<string, Supplier, Document<unknown, {}, Supplier, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Supplier & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    address?: import("mongoose").SchemaDefinitionProperty<string, Supplier, Document<unknown, {}, Supplier, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Supplier & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    taxId?: import("mongoose").SchemaDefinitionProperty<string, Supplier, Document<unknown, {}, Supplier, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Supplier & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isActive?: import("mongoose").SchemaDefinitionProperty<boolean, Supplier, Document<unknown, {}, Supplier, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Supplier & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    notes?: import("mongoose").SchemaDefinitionProperty<string, Supplier, Document<unknown, {}, Supplier, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Supplier & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Supplier>;
