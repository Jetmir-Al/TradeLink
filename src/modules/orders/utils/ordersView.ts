import { poTotal } from '../../../data/orders';
import type { PoStatus, PurchaseOrder } from '../../../data/orders';

export type StatusTab = 'all' | 'pending' | 'active' | 'delivered' | 'cancelled';
export type DateRange = '30d' | '90d' | 'ytd';
export type OrdersSortKey = 'id' | 'date' | 'supplier' | 'total';
export type SortDirection = 'ascending' | 'descending';

export const NOW = new Date('2026-11-24T00:00:00');

export const STATUS_TABS: Array<{ value: StatusTab; label: string; statuses: PoStatus[] | null }> = [
    { value: 'all', label: 'All Orders', statuses: null },
    { value: 'pending', label: 'Pending Approval', statuses: ['pending-approval'] },
    { value: 'active', label: 'Processing & In Transit', statuses: ['processing', 'in-transit'] },
    { value: 'delivered', label: 'Delivered', statuses: ['delivered'] },
    { value: 'cancelled', label: 'Cancelled / Disputed', statuses: ['cancelled'] }
];

export const DATE_RANGE_LABELS: Record<DateRange, string> = {
    '30d': 'Last 30 Days',
    '90d': 'Last 90 Days',
    ytd: '2026 YTD'
};

export const STATUS_TONES: Record<PoStatus, 'success' | 'info' | 'warning' | 'danger'> = {
    delivered: 'success',
    'in-transit': 'info',
    processing: 'info',
    'pending-approval': 'warning',
    cancelled: 'danger'
};

export const SORT_LABELS: Record<OrdersSortKey, string> = {
    id: 'PO number',
    date: 'order date',
    supplier: 'supplier',
    total: 'total value'
};

export const matchesTab = (order: PurchaseOrder, tab: StatusTab): boolean => {
    const entry = STATUS_TABS.find((item) => item.value === tab);
    return !entry || entry.statuses === null || entry.statuses.includes(order.status);
};

export const matchesDateRange = (order: PurchaseOrder, range: DateRange): boolean => {
    const submitted = new Date(`${order.submittedOn}T00:00:00`);
    if (range === 'ytd') return submitted.getFullYear() === NOW.getFullYear();
    const days = range === '30d' ? 30 : 90;
    const cutoff = new Date(NOW.getTime() - days * 24 * 60 * 60 * 1000);
    return submitted >= cutoff;
};

const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

export const compareOrders = (a: PurchaseOrder, b: PurchaseOrder, key: OrdersSortKey): number => {
    if (key === 'total') return poTotal(a) - poTotal(b);
    if (key === 'date') return collator.compare(a.submittedOn, b.submittedOn);
    if (key === 'supplier') return collator.compare(a.supplier, b.supplier);
    return collator.compare(a.id, b.id);
};