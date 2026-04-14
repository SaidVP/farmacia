import { Model } from 'mongoose';
import { Sale, SaleDocument } from '../sales/schemas/sale.schema';
import { Product, ProductDocument } from '../products/schemas/product.schema';
export declare class ReportsService {
    private saleModel;
    private productModel;
    constructor(saleModel: Model<SaleDocument>, productModel: Model<ProductDocument>);
    getDashboard(): Promise<{
        todayRevenue: any;
        todaySalesCount: any;
        totalProducts: number;
        lowStockProducts: number;
        expiringProducts: number;
        recentSales: (Sale & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
        topProducts: (Product & import("mongoose").Document<import("mongoose").Types.ObjectId, any, any, Record<string, any>, {}> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        })[];
    }>;
    getSalesReport(startDate: string, endDate: string): Promise<{
        dailyData: any[];
        summary: any;
    }>;
    getTopProducts(limit?: number, startDate?: string, endDate?: string): Promise<any[]>;
    getPaymentMethodStats(startDate?: string, endDate?: string): Promise<any[]>;
}
