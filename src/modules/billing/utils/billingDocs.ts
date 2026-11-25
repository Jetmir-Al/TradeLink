import { INVOICE_STATUS_LABELS, invoiceDisplayStatus } from '../../../data/invoices';
import type { Invoice } from '../../../data/invoices';
import { findPartnerByName } from '../../../data/partners';
import { formatCurrency, formatDate } from '../../../utils/format';
import { downloadPdfDocument } from '../../../utils/orderDocuments';

const csvEscape = (value: string): string =>
    /[",\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;

const HEADERS = [
    'Invoice #',
    'Linked PO #',
    'Trading Partner',
    'Description',
    'Issue Date',
    'Due Date',
    'Amount (USD)',
    'Status',
    'Paid On',
    'Method',
    'Payment Reference'
];

export const downloadStatementCsv = (invoices: Invoice[]): void => {
    const rows = invoices.map((invoice) =>
        [
            invoice.id,
            invoice.poId ?? '',
            invoice.partner,
            invoice.description,
            invoice.issuedOn,
            invoice.dueOn,
            invoice.amount.toFixed(2),
            INVOICE_STATUS_LABELS[invoiceDisplayStatus(invoice)],
            invoice.paidOn ?? '',
            invoice.method ?? '',
            invoice.reference ?? ''
        ]
            .map(csvEscape)
            .join(',')
    );
    const csv = [HEADERS.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `tradelink-statement-${invoices.length}-invoices.csv`;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
};

export const downloadInvoicePdf = (invoice: Invoice): void => {
    const partner = findPartnerByName(invoice.partner);
    const lines = [
        'TradeLink - Accounts Payable Invoice',
        `Invoice: ${invoice.id}`,
        `Linked PO: ${invoice.poId ?? 'N/A (services)'}`,
        `Trading Partner: ${invoice.partner}`,
        `Description: ${invoice.description}`,
        `Issued: ${formatDate(invoice.issuedOn)}   Due: ${formatDate(invoice.dueOn)}`,
        `Status: ${INVOICE_STATUS_LABELS[invoiceDisplayStatus(invoice)]}`,
        '',
        `Amount Due: ${formatCurrency(invoice.amount)}`,
        ...(invoice.status === 'paid'
            ? [
                  `Paid On: ${invoice.paidOn ? formatDate(invoice.paidOn) : '-'}`,
                  `Method: ${invoice.method ?? '-'}   Reference: ${invoice.reference ?? '-'}`
              ]
            : []),
        '',
        'Remittance Instructions',
        `Beneficiary: ${invoice.partner}`,
        `Bank: ${partner?.bank.name ?? 'Pending verification'}`,
        `SWIFT/BIC: ${partner?.bank.swift ?? '-'}`,
        `Account: ${partner?.bank.account ?? '-'}`,
        `Wire Reference: ${invoice.id}`,
        '',
        'Generated from the TradeLink workspace (mock data).'
    ];
    downloadPdfDocument(`${invoice.id}.pdf`, lines);
};