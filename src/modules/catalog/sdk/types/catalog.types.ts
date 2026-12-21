import type { Tenant } from "../../../settings/sdk/types/tenant.types";

export type ProductPriceTier = {
    id: string;
    productId: string;
    product: Product;
    minQuantity: number;
    maxQuantity: number | null;
    unitPrice: number;
};

export type Product = {
    id: string;
    supplierTenantId: string;
    supplierTenant: Tenant;
    categoryId: string;
    category: Category;
    sku: string;
    name: string;
    manufacturer: string;
    packSizeLabel: string;
    baseUnitPrice: number;
    minimumOrderQuantity: number;
    stockQuantity: number;
    lowStockThreshold: number;
    technicalSpecsJson: string | null;
    createdAt: string;
    priceTiers: ProductPriceTier[];
};

export type Category = {
    id: string;
    name: string;
    slug: string;
    products: Product[];
};

export type CatalogFilterParams = {
    supplierTenantId?: string | null;
    categoryId?: string | null;
    search?: string | null;
    inStockOnly?: boolean;
    sortBy?: string | null;
    page?: number;
    pageSize?: number;
};
