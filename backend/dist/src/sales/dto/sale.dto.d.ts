import { PaymentMethod } from '../schemas/sale.schema';
export declare class SaleItemDto {
    product: string;
    quantity: number;
}
export declare class CreateSaleDto {
    client?: string;
    items: SaleItemDto[];
    paymentMethod?: PaymentMethod;
    promotionCode?: string;
    loyaltyPointsToUse?: number;
    notes?: string;
}
