import type { ShipmentFilterParams } from "../../sdk/types/shipment.types";

export const shipmentKeys = {
    all: ["shipments"] as const,
    lists: () => [...shipmentKeys.all, "list"] as const,
    list: (filter: ShipmentFilterParams) => [...shipmentKeys.lists(), filter] as const,
    details: () => [...shipmentKeys.all, "detail"] as const,
    detail: (shipmentId: string | null) => [...shipmentKeys.details(), shipmentId] as const,
    stats: () => [...shipmentKeys.all, "stats"] as const,
};
