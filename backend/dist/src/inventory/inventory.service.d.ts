import { Model } from 'mongoose';
import { InventoryMovement, InventoryMovementDocument } from './schemas/inventory-movement.schema';
interface CreateMovementDto {
    product: string;
    productName: string;
    type: string;
    quantity: number;
    previousStock: number;
    newStock: number;
    reason?: string;
    performedBy?: string;
    relatedSale?: string;
    lot?: string;
    supplier?: string;
}
export declare class InventoryService {
    private movementModel;
    constructor(movementModel: Model<InventoryMovementDocument>);
    createMovement(dto: CreateMovementDto): Promise<InventoryMovement>;
    getMovements(productId?: string, page?: number, limit?: number): Promise<{
        data: (import("mongoose").Document<unknown, {}, InventoryMovementDocument, {}, import("mongoose").DefaultSchemaOptions> & InventoryMovement & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        } & {
            id: string;
        })[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    getProductHistory(productId: string): Promise<(import("mongoose").Document<unknown, {}, InventoryMovementDocument, {}, import("mongoose").DefaultSchemaOptions> & InventoryMovement & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
}
export {};
