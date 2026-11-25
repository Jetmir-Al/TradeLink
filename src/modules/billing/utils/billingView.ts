import { invoiceDisplayStatus } from '../../../data/invoices';
import type { DisplayInvoiceStatus, Invoice } from '../../../data/invoices';

export type InvoiceSortKey = 'id' | 'issued' | 'due' | 'amount';
export type SortDirection = 'ascending' | 'descending';

export const SORT_LABELS: Record<InvoiceSortKey, string> = {
    id: 'Invoice number',
    issued: 'Issue date',
    due: 'Due date',
    amount: 'Amount'
};

export type StatusPill = 'all' | DisplayInvoiceStatus;

export const STATUS_PILLS: ReadonlyArray<{ value: StatusPill; label: string }> = [
    { value: 'all', label: 'All Invoices' },
    { value: 'open', label: 'Unpaid / Open' },
    { value: 'overdue', label: 'Overdue' },
    { value: 'paid', label: 'Paid' },
    { value: 'draft', label: 'Draft' }
];

const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

export const compareInvoices = (a: Invoice, b: Invoice, key: InvoiceSortKey): number => {
    if (key === 'amount') return a.amount - b.amount;
    if (key === 'issued') return a.issuedOn.localeCompare(b.issuedOn);
    if (key === 'due') return a.dueOn.localeCompare(b.dueOn);
    return collator.compare(a.id, b.id);
};

export const matchesPill = (invoice: Invoice, pill: StatusPill): boolean =>
    pill === 'all' || invoiceDisplayStatus(invoice) === pill;