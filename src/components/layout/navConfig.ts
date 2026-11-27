import type { ComponentType } from 'react';
import { Bell as IconBell, Boxes as IconCatalog, ClipboardList as IconPurchaseOrders, FileText as IconInvoices, Handshake as IconRfq, LayoutDashboard as IconDashboard, LifeBuoy as IconHelp, Settings as IconSettings, Truck as IconShipments, Users as IconPartners, Zap as IconQuickOrder } from 'lucide-react';

export type NavIconComponent = ComponentType<{ size?: number; className?: string }>;

export type NavItem = {
    id: string;
    label: string;
    hint: string;
    icon: NavIconComponent;
    path?: string;
    badge?: string;
};

export const PRIMARY_NAV: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', hint: 'Overview & KPIs', icon: IconDashboard, path: '/dashboard' },
    { id: 'catalog', label: 'Catalog & Inventory', hint: 'Wholesale SKUs & bulk pricing', icon: IconCatalog, path: '/catalog' },
    {
        id: 'quick-order',
        label: 'Quick Order Matrix',
        hint: 'High-density bulk SKU ordering',
        icon: IconQuickOrder,
        path: '/quick-order'
    },
    {
        id: 'purchase-orders',
        label: 'Purchase Orders',
        hint: 'Order history & tracking',
        icon: IconPurchaseOrders,
        path: '/purchase-orders',
        badge: '12'
    },
    {
        id: 'shipments',
        label: 'Shipments',
        hint: 'Inbound freight & receiving',
        icon: IconShipments,
        path: '/shipments'
    },
    {
        id: 'rfq',
        label: 'RFQs',
        hint: 'Bulk pricing negotiation',
        icon: IconRfq,
        path: '/rfq'
    },
    { id: 'partners', label: 'Suppliers / Buyers', hint: 'Trading partner directory', icon: IconPartners, path: '/suppliers' },
    { id: 'invoices', label: 'Invoices & Billing', hint: 'Statements & credit terms', icon: IconInvoices, path: '/invoices' }
];

export const UTILITY_NAV: NavItem[] = [
    {
        id: 'organization-settings',
        label: 'Organization Settings',
        hint: 'Entities, seats and approval flows',
        icon: IconSettings,
        path: '/settings'
    },
    { id: 'help', label: 'Help & Support', hint: 'Guides and network support', icon: IconHelp }
];

const EXTRA_PAGES: NavItem[] = [
    { id: 'notifications', label: 'Notifications', hint: 'Alerts & activity feed', icon: IconBell, path: '/notifications' }
];

export const getPageMeta = (pathname: string): NavItem => {
    const match = [...PRIMARY_NAV, ...UTILITY_NAV, ...EXTRA_PAGES].find((item) => item.path === pathname);
    return match ?? PRIMARY_NAV[0];
};
