import { ReportsService } from './reports.service';
export declare class ReportsController {
    private readonly reportsService;
    constructor(reportsService: ReportsService);
    getDashboard(): Promise<{
        todayRevenue: any;
        todaySalesCount: any;
        totalProducts: number;
        lowStockProducts: number;
        expiringProducts: number;
        recentSales: (import("../sales/schemas/sale.schema").Sale & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        topProducts: (import("../products/schemas/product.schema").Product & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
    }>;
    getSalesReport(startDate: string, endDate: string): Promise<{
        dailyData: any[];
        summary: any;
    }>;
    getTopProducts(limit: string, startDate: string, endDate: string): Promise<any[]>;
    getPaymentMethodStats(startDate: string, endDate: string): Promise<any[]>;
}
