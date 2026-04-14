import { SalesService } from './sales.service';
import { CreateSaleDto } from './dto/sale.dto';
export declare class SalesController {
    private readonly salesService;
    constructor(salesService: SalesService);
    create(createSaleDto: CreateSaleDto, user: any): Promise<import("./schemas/sale.schema").Sale>;
    findAll(page: number, limit: number, startDate: string, endDate: string): Promise<{
        data: (import("mongoose").Document<unknown, {}, import("./schemas/sale.schema").SaleDocument, {}, import("mongoose").DefaultSchemaOptions> & import("./schemas/sale.schema").Sale & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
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
    getDailySummary(date: string): Promise<{
        totalSales: number;
        totalRevenue: number;
        totalTax: number;
        date: Date;
    }>;
    findOne(id: string): Promise<import("./schemas/sale.schema").Sale>;
    cancel(id: string, user: any): Promise<import("./schemas/sale.schema").Sale>;
}
