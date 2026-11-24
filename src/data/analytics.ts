import type { CategoryId } from './catalog';
import { CATEGORY_LABELS } from './catalog';

export const COMPANY = {
    name: 'Acme Industrial Supply',
    context: 'Wholesale Operations',
    buyerId: 'BUY-0042',
    creditLimit: 100000,
    creditUsed: 65000
};

export type DateRangeId = 'last-30' | 'quarter' | 'ytd';

export const DATE_RANGES: ReadonlyArray<{ id: DateRangeId; label: string; caption: string }> = [
    { id: 'last-30', label: 'Last 30 Days', caption: 'Oct 24 – Nov 23, 2026' },
    { id: 'quarter', label: 'This Quarter', caption: 'Q4 2026 · Oct 1 – Nov 23' },
    { id: 'ytd', label: 'Year to Date', caption: 'Jan 1 – Nov 23, 2026' }
];

export type RangeKpis = {
    spend: number;
    spendDelta: number;
    openPos: number;
    pendingApproval: number;
    inTransit: number;
    leadTimeDays: number;
    leadDeltaDays: number;
};

export const RANGE_KPIS: Record<DateRangeId, RangeKpis> = {
    'last-30': {
        spend: 148920,
        spendDelta: 12.4,
        openPos: 18,
        pendingApproval: 4,
        inTransit: 14,
        leadTimeDays: 2.4,
        leadDeltaDays: -0.3
    },
    quarter: {
        spend: 281410,
        spendDelta: 8.7,
        openPos: 18,
        pendingApproval: 4,
        inTransit: 14,
        leadTimeDays: 2.6,
        leadDeltaDays: -0.1
    },
    ytd: {
        spend: 1284630,
        spendDelta: 15.2,
        openPos: 18,
        pendingApproval: 4,
        inTransit: 14,
        leadTimeDays: 2.7,
        leadDeltaDays: -0.4
    }
};

export type MonthPoint = {
    month: string;
    completedSpend: number;
    pendingSpend: number;
    completedOrders: number;
    pendingOrders: number;
};

export const MONTHLY_TREND: MonthPoint[] = [
    { month: 'Jun', completedSpend: 98400, pendingSpend: 14200, completedOrders: 64, pendingOrders: 9 },
    { month: 'Jul', completedSpend: 104750, pendingSpend: 16850, completedOrders: 71, pendingOrders: 11 },
    { month: 'Aug', completedSpend: 111300, pendingSpend: 12400, completedOrders: 68, pendingOrders: 8 },
    { month: 'Sep', completedSpend: 118900, pendingSpend: 17600, completedOrders: 77, pendingOrders: 12 },
    { month: 'Oct', completedSpend: 121340, pendingSpend: 11150, completedOrders: 74, pendingOrders: 7 },
    { month: 'Nov', completedSpend: 132610, pendingSpend: 16310, completedOrders: 81, pendingOrders: 10 }
];

export type CategorySlice = {
    id: CategoryId;
    label: string;
    percent: number;
    amount: number;
};

export const CATEGORY_SPEND: CategorySlice[] = [
    { id: 'bearings', label: CATEGORY_LABELS.bearings, percent: 42, amount: 62546.4 },
    { id: 'fasteners', label: CATEGORY_LABELS.fasteners, percent: 28, amount: 41697.6 },
    { id: 'hydraulics', label: CATEGORY_LABELS.hydraulics, percent: 19, amount: 28294.8 },
    { id: 'safety', label: CATEGORY_LABELS.safety, percent: 11, amount: 16381.2 }
];

export const LOW_STOCK_SKUS: string[] = ['SKU-4409', 'SKU-6217', 'SKU-7305', 'SKU-5121'];