import type { BadgeTone } from '../components/ui/StatusBadge/StatusBadge';

export const BILLING_NOW = new Date('2026-11-24T00:00:00');

export type InvoiceStatus = 'open' | 'paid' | 'draft';
export type DisplayInvoiceStatus = InvoiceStatus | 'overdue';

export const INVOICE_STATUS_LABELS: Record<DisplayInvoiceStatus, string> = {
    open: 'Open',
    overdue: 'Overdue',
    paid: 'Paid',
    draft: 'Draft'
};

export const INVOICE_STATUS_TONES: Record<DisplayInvoiceStatus, BadgeTone> = {
    open: 'info',
    overdue: 'danger',
    paid: 'success',
    draft: 'neutral'
};

export type Invoice = {
    id: string;
    poId: string | null;
    partner: string;
    description: string;
    issuedOn: string;
    dueOn: string;
    amount: number;
    status: InvoiceStatus;
    paidOn?: string;
    method?: 'Wire' | 'ACH';
    reference?: string;
};

export const INVOICES: Invoice[] = [
    {
        id: 'INV-2026-4112',
        poId: 'PO-2026-0145',
        partner: 'SafeGuard Supply',
        description: 'Final delivery settlement',
        issuedOn: '2026-11-13',
        dueOn: '2026-12-13',
        amount: 4370,
        status: 'open'
    },
    {
        id: 'INV-2026-4111',
        poId: 'PO-2026-0144',
        partner: 'Precision Bearing Co.',
        description: 'Final delivery settlement',
        issuedOn: '2026-11-09',
        dueOn: '2026-12-09',
        amount: 6240,
        status: 'open'
    },
    {
        id: 'INV-2026-4110',
        poId: 'PO-2026-0143',
        partner: 'FastenRight Industrial',
        description: 'Milestone 2 · shipment release',
        issuedOn: '2026-11-06',
        dueOn: '2027-01-05',
        amount: 5480,
        status: 'open'
    },
    {
        id: 'INV-2026-4109',
        poId: 'PO-2026-0148',
        partner: 'Precision Bearing Co.',
        description: 'Milestone 1 · production deposit',
        issuedOn: '2026-11-19',
        dueOn: '2026-12-19',
        amount: 4440,
        status: 'open'
    },
    {
        id: 'INV-2026-4108',
        poId: 'PO-2026-0141',
        partner: 'SafeGuard Supply',
        description: 'Final delivery settlement',
        issuedOn: '2026-10-31',
        dueOn: '2026-11-30',
        amount: 4120,
        status: 'open'
    },
    {
        id: 'INV-2026-4107',
        poId: 'PO-2026-0137',
        partner: 'Precision Bearing Co.',
        description: 'Milestone 2 · balance on delivery',
        issuedOn: '2026-10-15',
        dueOn: '2026-11-14',
        amount: 3120,
        status: 'open'
    },
    {
        id: 'INV-2026-4106',
        poId: 'PO-2026-0140',
        partner: 'SafeGuard Supply',
        description: 'Final delivery settlement',
        issuedOn: '2026-10-27',
        dueOn: '2026-11-26',
        amount: 5890,
        status: 'paid',
        paidOn: '2026-11-20',
        method: 'Wire',
        reference: 'WIRE-88412'
    },
    {
        id: 'INV-2026-4105',
        poId: 'PO-2026-0135',
        partner: 'HydraFlow Systems',
        description: 'Final delivery settlement',
        issuedOn: '2026-09-29',
        dueOn: '2026-10-29',
        amount: 7940,
        status: 'paid',
        paidOn: '2026-10-24',
        method: 'ACH',
        reference: 'ACH-55207'
    },
    {
        id: 'INV-2026-4104',
        poId: 'PO-2026-0146',
        partner: 'HydraFlow Systems',
        description: 'Milestone 1 · production deposit',
        issuedOn: '2026-11-15',
        dueOn: '2026-12-15',
        amount: 12400,
        status: 'paid',
        paidOn: '2026-11-22',
        method: 'Wire',
        reference: 'WIRE-88765'
    },
    {
        id: 'INV-2026-4103',
        poId: 'PO-2026-0139',
        partner: 'HydraFlow Systems',
        description: 'Milestone 1 · production deposit',
        issuedOn: '2026-11-20',
        dueOn: '2026-12-20',
        amount: 8260,
        status: 'draft'
    },
    {
        id: 'INV-2026-4102',
        poId: 'PO-2026-0142',
        partner: 'HydraFlow Systems',
        description: 'Milestone 1 · production deposit',
        issuedOn: '2026-11-21',
        dueOn: '2026-12-21',
        amount: 9150,
        status: 'draft'
    },
    {
        id: 'INV-2026-4101',
        poId: null,
        partner: 'VoltEdge Controls',
        description: 'Q3 control-panel retrofit services',
        issuedOn: '2026-09-15',
        dueOn: '2026-10-15',
        amount: 6480,
        status: 'paid',
        paidOn: '2026-10-12',
        method: 'ACH',
        reference: 'ACH-54981'
    }
];

export const PENDING_PO_COMMITMENTS = 37230;

const DAY_MS = 86400000;

export const invoiceDisplayStatus = (invoice: Invoice): DisplayInvoiceStatus => {
    if (invoice.status === 'open' && new Date(`${invoice.dueOn}T00:00:00`) < BILLING_NOW) return 'overdue';
    return invoice.status;
};

export const invoiceDaysUntilDue = (invoice: Invoice): number =>
    Math.round((new Date(`${invoice.dueOn}T00:00:00`).getTime() - BILLING_NOW.getTime()) / DAY_MS);

export const invoiceDueBadge = (invoice: Invoice): { label: string; tone: BadgeTone } => {
    const status = invoiceDisplayStatus(invoice);
    if (status === 'paid') return { label: 'Settled', tone: 'success' };
    if (status === 'draft') return { label: 'Not issued', tone: 'neutral' };
    const days = invoiceDaysUntilDue(invoice);
    if (days < 0) return { label: `${-days} days overdue`, tone: 'danger' };
    if (days === 0) return { label: 'Due today', tone: 'warning' };
    return { label: `Due in ${days} day${days === 1 ? '' : 's'}`, tone: days <= 7 ? 'warning' : 'neutral' };
};

const round2 = (value: number): number => Math.round(value * 100) / 100;

export type BillingSummary = {
    openTotal: number;
    openCount: number;
    overdueTotal: number;
    overdueCount: number;
    paidTotal: number;
    draftTotal: number;
    creditUsed: number;
};

export const billingSummary = (invoices: Invoice[]): BillingSummary => {
    let openTotal = 0;
    let openCount = 0;
    let overdueTotal = 0;
    let overdueCount = 0;
    let paidTotal = 0;
    let draftTotal = 0;
    for (const invoice of invoices) {
        const status = invoiceDisplayStatus(invoice);
        if (status === 'open') {
            openTotal += invoice.amount;
            openCount += 1;
        } else if (status === 'overdue') {
            overdueTotal += invoice.amount;
            overdueCount += 1;
        } else if (status === 'paid') {
            paidTotal += invoice.amount;
        } else {
            draftTotal += invoice.amount;
        }
    }
    return {
        openTotal: round2(openTotal),
        openCount,
        overdueTotal: round2(overdueTotal),
        overdueCount,
        paidTotal: round2(paidTotal),
        draftTotal: round2(draftTotal),
        creditUsed: round2(openTotal + overdueTotal + PENDING_PO_COMMITMENTS)
    };
};