import { Document, Types } from 'mongoose';
export type PromotionDocument = Promotion & Document;
export declare enum PromotionType {
    PERCENT = "percent",
    FIXED = "fixed",
    BUY_X_GET_Y = "buy_x_get_y"
}
export declare class Promotion {
    name: string;
    description: string;
    type: PromotionType;
    value: number;
    applicableProducts: Types.ObjectId[];
    applicableCategories: Types.ObjectId[];
    startDate: Date;
    endDate: Date;
    minPurchaseAmount: number;
    isActive: boolean;
    usageCount: number;
    maxUsageCount: number;
    code: string;
}
export declare const PromotionSchema: import("mongoose").Schema<Promotion, import("mongoose").Model<Promotion, any, any, any, any, any, Promotion>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Promotion, Document<unknown, {}, Promotion, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Promotion & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    name?: import("mongoose").SchemaDefinitionProperty<string, Promotion, Document<unknown, {}, Promotion, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Promotion & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    description?: import("mongoose").SchemaDefinitionProperty<string, Promotion, Document<unknown, {}, Promotion, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Promotion & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    type?: import("mongoose").SchemaDefinitionProperty<PromotionType, Promotion, Document<unknown, {}, Promotion, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Promotion & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    value?: import("mongoose").SchemaDefinitionProperty<number, Promotion, Document<unknown, {}, Promotion, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Promotion & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    applicableProducts?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId[], Promotion, Document<unknown, {}, Promotion, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Promotion & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    applicableCategories?: import("mongoose").SchemaDefinitionProperty<Types.ObjectId[], Promotion, Document<unknown, {}, Promotion, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Promotion & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    startDate?: import("mongoose").SchemaDefinitionProperty<Date, Promotion, Document<unknown, {}, Promotion, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Promotion & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    endDate?: import("mongoose").SchemaDefinitionProperty<Date, Promotion, Document<unknown, {}, Promotion, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Promotion & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    minPurchaseAmount?: import("mongoose").SchemaDefinitionProperty<number, Promotion, Document<unknown, {}, Promotion, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Promotion & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    isActive?: import("mongoose").SchemaDefinitionProperty<boolean, Promotion, Document<unknown, {}, Promotion, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Promotion & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    usageCount?: import("mongoose").SchemaDefinitionProperty<number, Promotion, Document<unknown, {}, Promotion, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Promotion & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    maxUsageCount?: import("mongoose").SchemaDefinitionProperty<number, Promotion, Document<unknown, {}, Promotion, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Promotion & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    code?: import("mongoose").SchemaDefinitionProperty<string, Promotion, Document<unknown, {}, Promotion, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Promotion & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Promotion>;
