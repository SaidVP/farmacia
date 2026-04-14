export declare class CreateProductDto {
    name: string;
    sku: string;
    description?: string;
    category?: string;
    supplier?: string;
    price: number;
    cost: number;
    stock?: number;
    minStock?: number;
    expiryDate?: string;
    lot?: string;
    barcode?: string;
    discountPercent?: number;
    requiresPrescription?: boolean;
}
export declare class UpdateProductDto {
    name?: string;
    description?: string;
    price?: number;
    stock?: number;
    minStock?: number;
    discountPercent?: number;
    category?: string;
    isActive?: boolean;
}
export declare class ProductQueryDto {
    search?: string;
    category?: string;
    page?: number;
    limit?: number;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}
