import { daysUntilEta } from '../../../data/shipments';
import type { Shipment, ShipmentStatus } from '../../../data/shipments';

export type StatusTab = 'all' | ShipmentStatus;

export const STATUS_TABS: Array<{ value: StatusTab; label: string }> = [
    { value: 'all', label: 'All Shipments' },
    { value: 'in-transit', label: 'In Transit' },
    { value: 'out-for-delivery', label: 'Out for Delivery' },
    { value: 'awaiting-receiving', label: 'Awaiting Receiving (POD)' },
    { value: 'delivered', label: 'Delivered' }
];

export const matchesTab = (shipment: Shipment, tab: StatusTab): boolean =>
    tab === 'all' || shipment.status === tab;

export type ShipmentsSortKey = 'id' | 'eta' | 'units';
export type SortDirection = 'ascending' | 'descending';

export const SORT_LABELS: Record<ShipmentsSortKey, string> = {
    id: 'Shipment number',
    eta: 'ETA or delivered date',
    units: 'Shipped units'
};

export const compareShipments = (a: Shipment, b: Shipment, key: ShipmentsSortKey): number => {
    if (key === 'id') return a.id.localeCompare(b.id);
    if (key === 'units') {
        const aUnits = a.lines.reduce((sum, line) => sum + line.shipped, 0);
        const bUnits = b.lines.reduce((sum, line) => sum + line.shipped, 0);
        return aUnits - bUnits;
    }
    const aDate = a.deliveredOn ?? a.eta;
    const bDate = b.deliveredOn ?? b.eta;
    return aDate.localeCompare(bDate);
};

export const etaCaption = (shipment: Shipment): string => {
    if (shipment.status === 'delivered') {
        return shipment.receiver ? `Received by ${shipment.receiver}` : 'Received';
    }
    if (shipment.status === 'awaiting-receiving') return 'Arrived · POD pending';
    const days = daysUntilEta(shipment);
    if (days < 0) return `${Math.abs(days)}d behind schedule`;
    if (days === 0) return 'Arriving today';
    if (days === 1) return 'Arriving tomorrow';
    return `In ${days} days`;
};