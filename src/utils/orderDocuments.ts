import { findSku, tierPriceFor } from '../data/catalog';
import {
    PO_STATUS_LABELS,
    poDiscount,
    poFreight,
    poGrandTotal,
    poLineTotal,
    poListSubtotal,
    poTax,
    poTotal
} from '../data/orders';
import type { PurchaseOrder } from '../data/orders';
import { formatCurrency, formatDate } from './format';

const triggerDownload = (blob: Blob, filename: string): void => {
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = filename;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
};

const invoiceLines = (order: PurchaseOrder): string[] => [
    'TradeLink - Wholesale Invoice',
    `PO Number: ${order.id}   Reference: ${order.reference}`,
    `Supplier: ${order.supplier}`,
    `Issued: ${formatDate(order.submittedOn)}   Status: ${PO_STATUS_LABELS[order.status]}`,
    `Payment Terms: ${order.terms}`,
    `Ship To: ${order.shipTo}`,
    '',
    'Line Items',
    ...order.lines.map((line) => {
        const sku = findSku(line.sku);
        const unitPrice = sku ? tierPriceFor(sku, line.qty) : 0;
        return `${line.sku}  ${sku?.name ?? 'Unknown item'}  |  ${line.qty} x ${formatCurrency(unitPrice)} = ${formatCurrency(poLineTotal(line))}`;
    }),
    '',
    `Subtotal (list): ${formatCurrency(poListSubtotal(order))}`,
    `Volume Discount: -${formatCurrency(poDiscount(order))}`,
    `Goods Subtotal:  ${formatCurrency(poTotal(order))}`,
    `Freight:         ${formatCurrency(poFreight(order))}`,
    `Tax (8.25%):     ${formatCurrency(poTax(order))}`,
    `Grand Total:     ${formatCurrency(poGrandTotal(order))}`,
    '',
    'Generated from the TradeLink workspace (mock data).'
];

export const downloadInvoice = (order: PurchaseOrder): void => {
    const blob = new Blob([invoiceLines(order).join('\n')], { type: 'text/plain;charset=utf-8' });
    triggerDownload(blob, `${order.id}-invoice.txt`);
};

const pdfEscape = (text: string): string =>
    text
        .replace(/[^\x20-\x7E]/g, '-')
        .replace(/\\/g, '\\\\')
        .replace(/\(/g, '\\(')
        .replace(/\)/g, '\\)');

const buildPdf = (lines: string[]): Blob => {
    const capped = lines.slice(0, 54);
    const content = [
        'BT /F1 9 Tf 13 TL 50 750 Td',
        ...capped.map((line) => `(${pdfEscape(line)}) Tj T*`),
        'ET'
    ].join('\n');

    const objects = [
        '<< /Type /Catalog /Pages 2 0 R >>',
        '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
        '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
        '<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>',
        `<< /Length ${content.length} >>\nstream\n${content}\nendstream`
    ];

    let pdf = '%PDF-1.4\n';
    const offsets: number[] = [];
    objects.forEach((body, index) => {
        offsets.push(pdf.length);
        pdf += `${index + 1} 0 obj\n${body}\nendobj\n`;
    });

    const xrefStart = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
    for (const offset of offsets) {
        pdf += `${String(offset).padStart(10, '0')} 00000 n \n`;
    }
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

    return new Blob([pdf], { type: 'application/pdf' });
};

export const downloadInvoicePdf = (order: PurchaseOrder): void => {
    triggerDownload(buildPdf(invoiceLines(order)), `${order.id}-invoice.pdf`);
};

export const downloadPdfDocument = (filename: string, lines: string[]): void => {
    triggerDownload(buildPdf(lines), filename);
};

export const downloadTextDocument = (filename: string, lines: string[]): void => {
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    triggerDownload(blob, filename);
};