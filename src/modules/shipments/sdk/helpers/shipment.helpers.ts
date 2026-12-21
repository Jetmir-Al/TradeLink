import {
    RECEIVING_CONDITION,
    SHIPMENT_STATUS,
    type Shipment,
    type ShipmentStatus,
} from "../types/shipment.types";

const ACTIVE_SHIPMENT_STATUSES: ReadonlySet<ShipmentStatus> = new Set<ShipmentStatus>([
    SHIPMENT_STATUS.Preparing,
    SHIPMENT_STATUS.InTransit,
    SHIPMENT_STATUS.AtRegionalHub,
    SHIPMENT_STATUS.OutForDelivery,
]);

const SHIPMENT_STATUS_LABELS: Record<ShipmentStatus, string> = {
    [SHIPMENT_STATUS.Preparing]: "Preparing",
    [SHIPMENT_STATUS.InTransit]: "In Transit",
    [SHIPMENT_STATUS.AtRegionalHub]: "At Regional Hub",
    [SHIPMENT_STATUS.OutForDelivery]: "Out for Delivery",
    [SHIPMENT_STATUS.Delivered]: "Delivered",
    [SHIPMENT_STATUS.Exception]: "Exception",
};

export const getShipmentStatusLabel = (status: ShipmentStatus): string => SHIPMENT_STATUS_LABELS[status];

export const isShipmentActive = (shipment: Shipment): boolean => ACTIVE_SHIPMENT_STATUSES.has(shipment.status);

export const canConfirmDelivery = (shipment: Shipment): boolean =>
    shipment.status !== SHIPMENT_STATUS.Delivered &&
    shipment.receivingCondition === RECEIVING_CONDITION.Pending;

export const getShippedUnits = (shipment: Shipment): number =>
    shipment.items.reduce((total, item) => total + item.quantityShipped, 0);
