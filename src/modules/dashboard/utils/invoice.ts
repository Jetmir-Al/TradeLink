import { findSku, tierPriceFor } from '../../../data/catalog';
import { poLineTotal, poTotal } from '../../../data/orders';
import type { PurchaseOrder } from '../../../data/orders';
import { formatCurrency, formatDate } from '../../../utils/format';

export const downloadInvoice = (order: PurchaseOrder): void => {
    const lines = order.lines.map((line) => {
        const sku = findSku(line.sku);
        const unitPrice = sku ? tierPriceFor(sku, line.qty) : 0;
        return `${line.sku}  ${sku?.name ?? 'Unknown item'}\n    ${line.qty} x ${formatCurrency(unitPrice)} = ${formatCurrency(poLineTotal(line))}`;
    });

    const text = [
        'TradeLink — Wholesale Invoice',
        `PO Number: ${order.id}`,
        `Supplier: ${order.supplier}`,
        `Submitted: ${formatDate(order.submittedOn)}`,
        `Payment Terms: ${order.terms}`,
        `Ship To: ${order.shipTo}`,
        '',
        'Line Items',
        ...lines,
        '',
        `Grand Total: ${formatCurrency(poTotal(order))}`,
        '',
        'Generated from the TradeLink workspace (mock data).'
    ].join('\n');

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${order.id}-invoice.txt`;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
};