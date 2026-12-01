import { PO_STATUS_LABELS, poDiscount, poFreight, poGrandTotal, poListSubtotal, poTax, poTotal, poUnits } from '../../../data/orders';
import type { PurchaseOrder } from '../../../data/orders';

const csvEscape = (value: string): string =>
    /[",\n]/.test(value) ? `"${value.replace(/"/g, '""')}"` : value;

const HEADERS = [
    'PO Number',
    'Reference',
    'Order Date',
    'Expected Delivery',
    'Supplier',
    'Payment Terms',
    'Status',
    'Line Items',
    'Total Units',
    'Subtotal (List)',
    'Volume Discount',
    'Goods Subtotal',
    'Freight',
    'Tax',
    'Grand Total'
];

export const downloadOrdersCsv = (orders: PurchaseOrder[]): void => {
    const rows = orders.map((order) =>
        [
            order.id,
            order.reference,
            order.submittedOn,
            order.expectedOn ?? '',
            order.supplier,
            order.terms,
            PO_STATUS_LABELS[order.status],
            String(order.lines.length),
            String(poUnits(order)),
            poListSubtotal(order).toFixed(2),
            poDiscount(order).toFixed(2),
            poTotal(order).toFixed(2),
            poFreight(order).toFixed(2),
            poTax(order).toFixed(2),
            poGrandTotal(order).toFixed(2)
        ]
            .map(csvEscape)
            .join(',')
    );

    const csv = [HEADERS.join(','), ...rows].join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `tradelink-purchase-orders-${orders.length}-selected.csv`;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
};