import { Model } from 'mongoose';
import { Sale, SaleDocument } from './schemas/sale.schema';
import { CreateSaleDto } from './dto/sale.dto';
import { ProductsService } from '../products/products.service';
import { InventoryService } from '../inventory/inventory.service';
export declare class SalesService {
    private saleModel;
    private productsService;
    private inventoryService;
    constructor(saleModel: Model<SaleDocument>, productsService: ProductsService, inventoryService: InventoryService);
    create(createSaleDto: CreateSaleDto, sellerId: string): Promise<Sale>;
    findAll(page?: number, limit?: number, startDate?: string, endDate?: string): Promise<{
        data: (import("mongoose").Document<unknown, {}, SaleDocument, {}, import("mongoose").DefaultSchemaOptions> & Sale & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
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
    findOne(id: string): Promise<Sale>;
    cancel(id: string, userId: string): Promise<Sale>;
    getDailySummary(date?: string): Promise<{
        totalSales: number;
        totalRevenue: number;
        totalTax: number;
        date: Date;
    }>;
}
