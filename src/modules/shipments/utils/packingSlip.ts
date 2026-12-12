import { findSku } from '../../../data/catalog';
import { SHIPMENT_STATUS_LABELS, shipmentBackorder, shipmentOrdered, shipmentShipped } from '../../../data/shipments';
import type { Shipment } from '../../../data/shipments';
import { formatDate, formatInteger } from '../../../utils/format';
import { downloadPdfDocument } from '../../../utils/orderDocuments';

export const packingSlipLines = (shipment: Shipment): string[] => [
    'TradeLink - Packing Slip',
    `Shipment: ${shipment.id}   Linked PO: ${shipment.poId}`,
    `Supplier: ${shipment.supplier}`,
    `Carrier: ${shipment.carrier}   Tracking: ${shipment.tracking}`,
    `Service: ${shipment.service}`,
    `Origin: ${shipment.origin}`,
    `Destination: ${shipment.destination}`,
    `Handling Units: ${shipment.pallets} pallets / ${formatInteger(shipment.weightKg)} kg`,
    `ETA: ${formatDate(shipment.eta)}   Status: ${SHIPMENT_STATUS_LABELS[shipment.status]}`,
    '',
    'Manifest (this delivery)',
    ...shipment.lines.map((line) => {
        const sku = findSku(line.sku);
        const backorder = Math.max(0, line.ordered - line.shipped);
        return `${line.sku}  ${sku?.name ?? 'Unknown item'}  |  ordered ${line.ordered}  shipped ${line.shipped}  backorder ${backorder}`;
    }),
    '',
    `Total ordered: ${formatInteger(shipmentOrdered(shipment))} units`,
    `Shipped this delivery: ${formatInteger(shipmentShipped(shipment))} units`,
    `Remaining backorder: ${formatInteger(shipmentBackorder(shipment))} units`,
    '',
    shipment.receiver
        ? `Received by ${shipment.receiver} on ${shipment.deliveredOn ? formatDate(shipment.deliveredOn) : '-'}`
        : 'Receiving confirmation pending at destination dock.',
    'Generated from the TradeLink workspace (mock data).'
];

export const downloadPackingSlip = (shipment: Shipment): void => {
    downloadPdfDocument(`${shipment.id}-packing-slip.pdf`, packingSlipLines(shipment));
};