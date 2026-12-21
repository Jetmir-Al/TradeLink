import { INVOICE_STATUS, type Invoice, type InvoiceStatus } from "../types/invoice.types";

const INVOICE_STATUS_LABELS: Record<InvoiceStatus, string> = {
    [INVOICE_STATUS.Draft]: "Draft",
    [INVOICE_STATUS.Open]: "Open",
    [INVOICE_STATUS.Overdue]: "Overdue",
    [INVOICE_STATUS.Paid]: "Paid",
    [INVOICE_STATUS.Voided]: "Voided",
};

export const getInvoiceStatusLabel = (status: InvoiceStatus): string => INVOICE_STATUS_LABELS[status];

export const getInvoiceBalanceDue = (invoice: Invoice): number =>
    Math.max(0, invoice.totalAmount - invoice.amountPaid);

export const isInvoicePayable = (invoice: Invoice): boolean =>
    (invoice.status === INVOICE_STATUS.Open || invoice.status === INVOICE_STATUS.Overdue) &&
    invoice.amountPaid < invoice.totalAmount;

export const getInvoiceDaysUntilDue = (invoice: Invoice, reference: Date = new Date()): number => {
    const dueDate = new Date(invoice.dueDate);
    if (Number.isNaN(dueDate.getTime())) {
        return 0;
    }
    const millisecondsPerDay = 24 * 60 * 60 * 1000;
    return Math.ceil((dueDate.getTime() - reference.getTime()) / millisecondsPerDay);
};
