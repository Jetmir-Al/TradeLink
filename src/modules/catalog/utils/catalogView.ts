import { listPrice } from '../../../data/catalog';
import type { CatalogSku, CategoryId } from '../../../data/catalog';
import { formatInteger } from '../../../utils/format';

export type CategoryFilter = 'all' | CategoryId;
export type StockFilter = 'all' | 'in-stock' | 'low' | 'backorder';
export type CatalogSortKey = 'sku' | 'name' | 'stock' | 'price';
export type SortDirection = 'ascending' | 'descending';

export const STOCK_FILTER_LABELS: Record<StockFilter, string> = {
    all: 'All Items',
    'in-stock': 'In Stock (> 100 units)',
    low: 'Low Stock',
    backorder: 'Backorderable'
};

export const SORT_LABELS: Record<CatalogSortKey, string> = {
    sku: 'SKU',
    name: 'product name',
    stock: 'stock level',
    price: 'unit price'
};

export const matchesStock = (sku: CatalogSku, filter: StockFilter): boolean => {
    if (filter === 'in-stock') return sku.unitsOnHand > 100;
    if (filter === 'low') return sku.stockStatus === 'low-stock';
    if (filter === 'backorder') return sku.backorderable;
    return true;
};

const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

export const compareSkus = (a: CatalogSku, b: CatalogSku, key: CatalogSortKey): number => {
    if (key === 'stock') return a.unitsOnHand - b.unitsOnHand;
    if (key === 'price') return listPrice(a) - listPrice(b);
    if (key === 'name') return collator.compare(a.name, b.name);
    return collator.compare(a.sku, b.sku);
};

export const stockPill = (sku: CatalogSku): { tone: 'success' | 'warning'; label: string } =>
    sku.stockStatus === 'low-stock'
        ? { tone: 'warning', label: `${formatInteger(sku.unitsOnHand)} Left` }
        : { tone: 'success', label: `${formatInteger(sku.unitsOnHand)} Available` };

export const tierRangeLabel = (sku: CatalogSku, index: number): string => {
    const tier = sku.tiers[index];
    const next = sku.tiers[index + 1];
    return next ? `${tier.minQty}–${next.minQty - 1}` : `${tier.minQty}+`;
};