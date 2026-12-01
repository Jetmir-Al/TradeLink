import { PURCHASE_ORDERS, poGrandTotal } from './orders';
import { formatCurrency } from '../utils/format';

export const NOTIFICATIONS_NOW = new Date('2026-11-24T09:30:00');

export type NotificationCategory = 'orders' | 'billing' | 'inventory';

export const NOTIFICATION_CATEGORY_LABELS: Record<NotificationCategory, string> = {
    orders: 'Orders & Approvals',
    billing: 'Billing & Invoices',
    inventory: 'Inventory Alerts'
};

export type NotificationTone = 'success' | 'warning' | 'danger' | 'info';

export type NotificationAction = {
    label: string;
    to: string;
};

export type AppNotification = {
    id: string;
    category: NotificationCategory;
    tone: NotificationTone;
    title: string;
    body: string;
    timestamp: string;
    read: boolean;
    action?: NotificationAction;
};

const poAmount = (id: string): string => {
    const order = PURCHASE_ORDERS.find((entry) => entry.id === id);
    return order ? formatCurrency(poGrandTotal(order)) : '';
};

export const SEED_NOTIFICATIONS: AppNotification[] = [
    {
        id: 'nt-01',
        category: 'orders',
        tone: 'warning',
        title: 'Order approval required',
        body: `PO-2026-0147 (${poAmount('PO-2026-0147')}) exceeds buyer limit and awaits approval.`,
        timestamp: '2026-11-24T09:18:00',
        read: false,
        action: { label: 'Review PO', to: '/purchase-orders' }
    },
    {
        id: 'nt-02',
        category: 'orders',
        tone: 'info',
        title: 'Shipment dispatched',
        body: 'Precision Bearing Co. shipped PO-2026-0148 via DHL Freight. ETA Nov 25.',
        timestamp: '2026-11-24T07:30:00',
        read: false,
        action: { label: 'Track shipment', to: '/purchase-orders' }
    },
    {
        id: 'nt-03',
        category: 'billing',
        tone: 'danger',
        title: 'Invoice due soon',
        body: 'INV-2026-4108 ($4,120.00) is due in 6 days. Schedule a wire to avoid late terms.',
        timestamp: '2026-11-24T04:30:00',
        read: false,
        action: { label: 'View invoice', to: '/invoices' }
    },
    {
        id: 'nt-04',
        category: 'inventory',
        tone: 'warning',
        title: 'Low stock alert',
        body: 'SKU-4409 (Steel Ball Bearings 6204-2RS) dropped below 15 units — 12 boxes on hand.',
        timestamp: '2026-11-23T16:05:00',
        read: true,
        action: { label: 'Reorder SKU', to: '/catalog?q=SKU-4409' }
    },
    {
        id: 'nt-05',
        category: 'billing',
        tone: 'danger',
        title: 'Invoice overdue',
        body: 'INV-2026-4107 ($3,120.00) is 10 days past due. Credit line exposure increased.',
        timestamp: '2026-11-22T10:12:00',
        read: true,
        action: { label: 'View invoice', to: '/invoices' }
    },
    {
        id: 'nt-06',
        category: 'billing',
        tone: 'success',
        title: 'Payment confirmed',
        body: 'Wire WIRE-88412 settled INV-2026-4106 ($5,890.00) with SafeGuard Supply.',
        timestamp: '2026-11-20T14:40:00',
        read: true,
        action: { label: 'View invoice', to: '/invoices' }
    },
    {
        id: 'nt-07',
        category: 'orders',
        tone: 'success',
        title: 'Order delivered',
        body: 'PO-2026-0145 (SafeGuard Supply) received at Dock 1 · Safety & MRO, 131 units.',
        timestamp: '2026-11-19T09:05:00',
        read: true,
        action: { label: 'Review PO', to: '/purchase-orders' }
    },
    {
        id: 'nt-08',
        category: 'orders',
        tone: 'warning',
        title: 'Order approval required',
        body: `PO-2026-0142 (${poAmount('PO-2026-0142')}) on Wire Transfer terms awaits finance sign-off.`,
        timestamp: '2026-11-17T11:22:00',
        read: true,
        action: { label: 'Review PO', to: '/purchase-orders' }
    },
    {
        id: 'nt-09',
        category: 'inventory',
        tone: 'info',
        title: 'Price break updated',
        body: 'Precision Bearing Co. published new tier pricing on SKU-4412 effective Dec 1.',
        timestamp: '2026-11-16T08:45:00',
        read: true,
        action: { label: 'View SKU', to: '/catalog?q=SKU-4412' }
    },
    {
        id: 'nt-10',
        category: 'orders',
        tone: 'info',
        title: 'Shipment dispatched',
        body: 'HydraFlow Systems shipped PO-2026-0146 via FedEx Freight. ETA Nov 27.',
        timestamp: '2026-11-14T15:30:00',
        read: true,
        action: { label: 'Track shipment', to: '/purchase-orders' }
    }
];

export const notificationRelativeTime = (timestamp: string): string => {
    const then = new Date(timestamp);
    const minutes = Math.round((NOTIFICATIONS_NOW.getTime() - then.getTime()) / 60000);
    if (minutes < 60) return `${Math.max(minutes, 1)}m ago`;
    const hours = Math.round(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.round(hours / 24);
    if (days === 1) return 'Yesterday';
    return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }).format(then);
};