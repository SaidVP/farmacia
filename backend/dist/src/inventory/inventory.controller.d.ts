import { InventoryService } from './inventory.service';
export declare class InventoryController {
    private readonly inventoryService;
    constructor(inventoryService: InventoryService);
    getMovements(productId: string, page: number, limit: number): Promise<{
        data: (import("mongoose").Document<unknown, {}, import("./schemas/inventory-movement.schema").InventoryMovementDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/inventory-movement.schema").InventoryMovement & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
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
    getProductHistory(productId: string): Promise<(import("mongoose").Document<unknown, {}, import("./schemas/inventory-movement.schema").InventoryMovementDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/inventory-movement.schema").InventoryMovement & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    } & {
        id: string;
    })[]>;
}
