import { findSku, listPrice, tierPriceFor } from './catalog';

export type PoStatus = 'pending-approval' | 'processing' | 'in-transit' | 'delivered' | 'cancelled';

export const PO_STATUS_LABELS: Record<PoStatus, string> = {
    'pending-approval': 'Pending Approval',
    processing: 'Processing',
    'in-transit': 'In Transit',
    delivered: 'Delivered',
    cancelled: 'Cancelled'
};

export type PoLineItem = {
    sku: string;
    qty: number;
};

export type PurchaseOrder = {
    id: string;
    reference: string;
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
        reference: 'REQ-2611-08',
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
        reference: 'REQ-2611-06',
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
        reference: 'REQ-2611-04',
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
        reference: 'REQ-2611-02',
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
        reference: 'REQ-2611-01',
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
        reference: 'REQ-2610-22',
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
        reference: 'REQ-2610-20',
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
        reference: 'REQ-2610-18',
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
    },
    {
        id: 'PO-2026-0140',
        reference: 'REQ-2610-16',
        supplier: 'SafeGuard Supply',
        submittedOn: '2026-10-26',
        status: 'delivered',
        terms: 'Net 30',
        shipTo: 'Acme Industrial Supply · Dock 1, Cleveland OH',
        lines: [
            { sku: 'SKU-7301', qty: 60 },
            { sku: 'SKU-7318', qty: 40 },
            { sku: 'SKU-7305', qty: 30 }
        ]
    },
    {
        id: 'PO-2026-0139',
        reference: 'REQ-2610-12',
        supplier: 'HydraFlow Systems',
        submittedOn: '2026-10-22',
        expectedOn: '2026-11-26',
        status: 'processing',
        terms: 'Net 30',
        shipTo: 'Acme Industrial Supply · Dock 4, Cleveland OH',
        lines: [
            { sku: 'SKU-6210', qty: 80 },
            { sku: 'SKU-6217', qty: 60 },
            { sku: 'SKU-6223', qty: 20 }
        ]
    },
    {
        id: 'PO-2026-0138',
        reference: 'REQ-2610-07',
        supplier: 'FastenRight Industrial',
        submittedOn: '2026-10-18',
        status: 'cancelled',
        terms: 'Net 60',
        shipTo: 'Acme Industrial Supply · Dock 2, Cleveland OH',
        lines: [
            { sku: 'SKU-5102', qty: 100 },
            { sku: 'SKU-5115', qty: 120 }
        ]
    },
    {
        id: 'PO-2026-0137',
        reference: 'REQ-2610-03',
        supplier: 'Precision Bearing Co.',
        submittedOn: '2026-10-14',
        status: 'delivered',
        terms: 'Net 30',
        shipTo: 'Acme Industrial Supply · Dock 4, Cleveland OH',
        lines: [
            { sku: 'SKU-4412', qty: 80 },
            { sku: 'SKU-4423', qty: 60 },
            { sku: 'SKU-8821', qty: 40 }
        ]
    },
    {
        id: 'PO-2026-0136',
        reference: 'REQ-2610-01',
        supplier: 'SafeGuard Supply',
        submittedOn: '2026-10-08',
        status: 'pending-approval',
        terms: 'Wire Transfer',
        shipTo: 'Acme Industrial Supply · Dock 1, Cleveland OH',
        lines: [
            { sku: 'SKU-7312', qty: 48 },
            { sku: 'SKU-7305', qty: 20 }
        ]
    },
    {
        id: 'PO-2026-0135',
        reference: 'REQ-2609-18',
        supplier: 'HydraFlow Systems',
        submittedOn: '2026-09-28',
        status: 'delivered',
        terms: 'Net 30',
        shipTo: 'Acme Industrial Supply · Dock 4, Cleveland OH',
        lines: [
            { sku: 'SKU-6204', qty: 30 },
            { sku: 'SKU-6210', qty: 50 }
        ]
    },
    {
        id: 'PO-2026-0134',
        reference: 'REQ-2609-12',
        supplier: 'FastenRight Industrial',
        submittedOn: '2026-09-24',
        status: 'pending-approval',
        terms: 'Net 60',
        shipTo: 'Acme Industrial Supply · Dock 2, Cleveland OH',
        lines: [
            { sku: 'SKU-5108', qty: 80 },
            { sku: 'SKU-5121', qty: 50 }
        ]
    }
];

export const poLineTotal = (line: PoLineItem): number => {
    const sku = findSku(line.sku);
    return sku ? tierPriceFor(sku, line.qty) * line.qty : 0;
};

export const poTotal = (order: PurchaseOrder): number =>
    order.lines.reduce((sum, line) => sum + poLineTotal(line), 0);

export const poListSubtotal = (order: PurchaseOrder): number =>
    order.lines.reduce((sum, line) => {
        const sku = findSku(line.sku);
        return sum + (sku ? listPrice(sku) * line.qty : 0);
    }, 0);

export const poUnits = (order: PurchaseOrder): number =>
    order.lines.reduce((sum, line) => sum + line.qty, 0);

export const FREIGHT_BASE = 95;
export const FREIGHT_PER_UNIT = 0.4;
export const FREIGHT_WAIVER_THRESHOLD = 10000;
export const TAX_RATE = 0.0825;

const round2 = (value: number): number => Math.round(value * 100) / 100;

export const poDiscount = (order: PurchaseOrder): number =>
    round2(poListSubtotal(order) - poTotal(order));

export const poFreight = (order: PurchaseOrder): number => {
    const subtotal = poTotal(order);
    if (subtotal === 0 || subtotal >= FREIGHT_WAIVER_THRESHOLD) return 0;
    return round2(FREIGHT_BASE + poUnits(order) * FREIGHT_PER_UNIT);
};

export const poTax = (order: PurchaseOrder): number => round2(poTotal(order) * TAX_RATE);

export const poGrandTotal = (order: PurchaseOrder): number =>
    round2(poTotal(order) + poFreight(order) + poTax(order));