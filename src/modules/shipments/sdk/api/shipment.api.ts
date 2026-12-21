import { api } from "../../../../config/api.config";
import type { PagedResult } from "../../../../config/api.types";
import type {
    ConfirmDeliveryPodRequest,
    CreateShipmentRequest,
    Shipment,
    ShipmentDashboardStats,
    ShipmentFilterParams,
} from "../types/shipment.types";

export const getShipments = async (
    filter: ShipmentFilterParams = {},
    signal?: AbortSignal
): Promise<PagedResult<Shipment>> => {
    const { data } = await api.get<PagedResult<Shipment>>("/shipments/shipments_pagination", {
        params: filter,
        signal,
    });
    return data;
};

export const getShipmentManifest = async (shipmentId: string, signal?: AbortSignal): Promise<Shipment> => {
    const { data } = await api.get<Shipment>(`/shipments/${shipmentId}/manifest`, { signal });
    return data;
};

export const getLogisticsStats = async (signal?: AbortSignal): Promise<ShipmentDashboardStats> => {
    const { data } = await api.get<ShipmentDashboardStats>("/shipments/logistics_stats", { signal });
    return data;
};

export const dispatchShipment = async (request: CreateShipmentRequest): Promise<void> => {
    await api.post("/shipments/dispatch", request);
};

export const confirmDeliveryPod = async (
    shipmentId: string,
    request: ConfirmDeliveryPodRequest
): Promise<void> => {
    await api.post(`/shipments/${shipmentId}/confirm_delivery_pod`, request);
};
