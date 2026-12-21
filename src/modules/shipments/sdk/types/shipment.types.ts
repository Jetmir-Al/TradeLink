import type { PurchaseOrder, PurchaseOrderItem } from "../../../orders/sdk/types/order.types";
import type { Tenant } from "../../../settings/sdk/types/tenant.types";
import type { User } from "../../../settings/sdk/types/user.types";

export const SHIPMENT_STATUS = {
    Preparing: 1,
    InTransit: 2,
    AtRegionalHub: 3,
    OutForDelivery: 4,
    Delivered: 5,
    Exception: 6,
} as const;

export type ShipmentStatus = (typeof SHIPMENT_STATUS)[keyof typeof SHIPMENT_STATUS];

export const RECEIVING_CONDITION = {
    Pending: 0,
    GoodCondition: 1,
    DamagedOrShort: 2,
} as const;

export type ReceivingCondition = (typeof RECEIVING_CONDITION)[keyof typeof RECEIVING_CONDITION];

export type ShipmentItem = {
    id: string;
    shipmentId: string;
    shipment: Shipment;
    purchaseOrderItemId: string;
    purchaseOrderItem: PurchaseOrderItem;
    skuSnapshot: string;
    productNameSnapshot: string;
    quantityShipped: number;
};

export type Shipment = {
    id: string;
    shipmentNumber: string;
    purchaseOrderId: string;
    purchaseOrder: PurchaseOrder;
    buyerTenantId: string;
    buyerTenant: Tenant;
    supplierTenantId: string;
    supplierTenant: Tenant;
    carrierName: string;
    trackingNumber: string;
    palletOrBoxCount: number;
    totalWeightKg: number;
    isPartialShipment: boolean;
    status: ShipmentStatus;
    dispatchedAt: string | null;
    estimatedArrivalDate: string | null;
    deliveredAt: string | null;
    receivedByUserId: string | null;
    receivedByUser: User | null;
    receiverNameSnapshot: string | null;
    receivingCondition: ReceivingCondition;
    receivingNotes: string | null;
    createdAt: string;
    items: ShipmentItem[];
};

export type ShipmentFilterParams = {
    status?: ShipmentStatus | null;
    search?: string | null;
    page?: number;
    pageSize?: number;
};

export type ShipmentDashboardStats = {
    inTransitCount: number;
    arrivingWithin48HoursCount: number;
    partialOrdersCount: number;
};

export type DispatchItem = {
    purchaseOrderItemId: string;
    quantityShipped: number;
};

export type CreateShipmentRequest = {
    purchaseOrderId: string;
    carrierName: string;
    trackingNumber: string;
    totalWeightKg: number;
    items: DispatchItem[];
};

export type ConfirmDeliveryPodRequest = {
    condition: ReceivingCondition;
    receivingNotes: string | null;
};
