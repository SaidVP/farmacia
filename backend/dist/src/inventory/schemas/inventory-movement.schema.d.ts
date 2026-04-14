import { Document, Types } from 'mongoose';
export type InventoryMovementDocument = InventoryMovement & Document;
export declare enum MovementType {
    IN = "in",
    OUT = "out",
    ADJUSTMENT = "adjustment",
    RETURN = "return",
    LOSS = "loss"
}
export declare class InventoryMovement {
    product: Types.ObjectId;
    productName: string;
    type: MovementType;
    quantity: number;
    previousStock: number;
    newStock: number;
    reason: string;
    performedBy: Types.ObjectId;
    relatedSale: Types.ObjectId;
    lot: string;
    supplier: string;
}
export declare const InventoryMovementSchema: import("mongoose").Schema<InventoryMovement, import("mongoose").Model<InventoryMovement, any, any, any, any, any, InventoryMovement>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, InventoryMovement, Document<unknown, {}, InventoryMovement, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<InventoryMovement & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    product?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, InventoryMovement, Document<unknown, {}, InventoryMovement, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<InventoryMovement & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    productName?: import("mongoose").SchemaDefinitionProperty<string, InventoryMovement, Document<unknown, {}, InventoryMovement, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<InventoryMovement & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    type?: import("mongoose").SchemaDefinitionProperty<MovementType, InventoryMovement, Document<unknown, {}, InventoryMovement, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<InventoryMovement & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    quantity?: import("mongoose").SchemaDefinitionProperty<number, InventoryMovement, Document<unknown, {}, InventoryMovement, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<InventoryMovement & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    previousStock?: import("mongoose").SchemaDefinitionProperty<number, InventoryMovement, Document<unknown, {}, InventoryMovement, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<InventoryMovement & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    newStock?: import("mongoose").SchemaDefinitionProperty<number, InventoryMovement, Document<unknown, {}, InventoryMovement, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<InventoryMovement & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    reason?: import("mongoose").SchemaDefinitionProperty<string, InventoryMovement, Document<unknown, {}, InventoryMovement, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<InventoryMovement & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    performedBy?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, InventoryMovement, Document<unknown, {}, InventoryMovement, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<InventoryMovement & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    relatedSale?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId, InventoryMovement, Document<unknown, {}, InventoryMovement, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<InventoryMovement & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    lot?: import("mongoose").SchemaDefinitionProperty<string, InventoryMovement, Document<unknown, {}, InventoryMovement, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<InventoryMovement & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    supplier?: import("mongoose").SchemaDefinitionProperty<string, InventoryMovement, Document<unknown, {}, InventoryMovement, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<InventoryMovement & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, InventoryMovement>;
