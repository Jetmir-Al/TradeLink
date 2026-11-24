import { findSku, tierPriceFor } from './catalog';

export type PoStatus = 'delivered' | 'in-transit' | 'pending-approval';

export const PO_STATUS_LABELS: Record<PoStatus, string> = {
    delivered: 'Delivered',
    'in-transit': 'In Transit',
    'pending-approval': 'Pending Approval'
};

export type PoLineItem = {
    sku: string;
    qty: number;
};

export type PurchaseOrder = {
    id: string;
    supplier: string;
    submittedOn: string;
    expectedOn?: string;
    status: PoStatus;
    terms: string;
    shipTo: string;
    lines: PoLineItem[];
};

export const PURCHASE_ORDERS: PurchaseOrder[] = [
    {
        id: 'PO-2026-0148',
        supplier: 'Precision Bearing Co.',
        submittedOn: '2026-11-18',
        expectedOn: '2026-11-25',
        status: 'in-transit',
        terms: 'Net 30',
        shipTo: 'Acme Industrial Supply · Dock 4, Cleveland OH',
        lines: [
            { sku: 'SKU-4409', qty: 120 },
            { sku: 'SKU-4412', qty: 150 },
            { sku: 'SKU-4417', qty: 200 },
            { sku: 'SKU-4423', qty: 120 }
        ]
    },
    {
        id: 'PO-2026-0147',
        supplier: 'FastenRight Industrial',
        submittedOn: '2026-11-17',
        status: 'pending-approval',
        terms: 'Net 60',
        shipTo: 'Acme Industrial Supply · Dock 2, Cleveland OH',
        lines: [
            { sku: 'SKU-5102', qty: 60 },
            { sku: 'SKU-5108', qty: 48 },
            { sku: 'SKU-5115', qty: 80 },
            { sku: 'SKU-5121', qty: 40 }
        ]
    },
    {
        id: 'PO-2026-0146',
        supplier: 'HydraFlow Systems',
        submittedOn: '2026-11-14',
        expectedOn: '2026-11-27',
        status: 'in-transit',
        terms: 'Net 30',
        shipTo: 'Acme Industrial Supply · Dock 4, Cleveland OH',
        lines: [
            { sku: 'SKU-6204', qty: 80 },
            { sku: 'SKU-6210', qty: 100 },
            { sku: 'SKU-6217', qty: 120 },
            { sku: 'SKU-6223', qty: 60 }
        ]
    },
    {
        id: 'PO-2026-0145',
        supplier: 'SafeGuard Supply',
        submittedOn: '2026-11-12',
        status: 'delivered',
        terms: 'Net 30',
        shipTo: 'Acme Industrial Supply · Dock 1, Cleveland OH',
        lines: [
            { sku: 'SKU-7301', qty: 40 },
            { sku: 'SKU-7305', qty: 25 },
            { sku: 'SKU-7312', qty: 36 },
            { sku: 'SKU-7318', qty: 30 }
        ]
    },
    {
        id: 'PO-2026-0144',
        supplier: 'Precision Bearing Co.',
        submittedOn: '2026-11-08',
        status: 'delivered',
        terms: 'Net 30',
        shipTo: 'Acme Industrial Supply · Dock 4, Cleveland OH',
        lines: [
            { sku: 'SKU-4409', qty: 50 },
            { sku: 'SKU-4412', qty: 60 },
            { sku: 'SKU-4417', qty: 80 }
        ]
    },
    {
        id: 'PO-2026-0143',
        supplier: 'FastenRight Industrial',
        submittedOn: '2026-11-05',
        expectedOn: '2026-11-24',
        status: 'in-transit',
        terms: 'Net 60',
        shipTo: 'Acme Industrial Supply · Dock 2, Cleveland OH',
        lines: [
            { sku: 'SKU-5102', qty: 120 },
            { sku: 'SKU-5108', qty: 100 },
            { sku: 'SKU-5115', qty: 150 },
            { sku: 'SKU-5121', qty: 60 }
        ]
    },
    {
        id: 'PO-2026-0142',
        supplier: 'HydraFlow Systems',
        submittedOn: '2026-11-03',
        status: 'pending-approval',
        terms: 'Wire Transfer',
        shipTo: 'Acme Industrial Supply · Dock 4, Cleveland OH',
        lines: [
            { sku: 'SKU-6204', qty: 40 },
            { sku: 'SKU-6223', qty: 45 }
        ]
    },
    {
        id: 'PO-2026-0141',
        supplier: 'SafeGuard Supply',
        submittedOn: '2026-10-30',
        status: 'delivered',
        terms: 'Net 30',
        shipTo: 'Acme Industrial Supply · Dock 1, Cleveland OH',
        lines: [
            { sku: 'SKU-7301', qty: 80 },
            { sku: 'SKU-7312', qty: 60 },
            { sku: 'SKU-7318', qty: 50 }
        ]
    }
];

export const poLineTotal = (line: PoLineItem): number => {
    const sku = findSku(line.sku);
    return sku ? tierPriceFor(sku, line.qty) * line.qty : 0;
};

export const poTotal = (order: PurchaseOrder): number =>
    order.lines.reduce((sum, line) => sum + poLineTotal(line), 0);