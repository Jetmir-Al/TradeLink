import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    confirmDeliveryPod,
    dispatchShipment,
    getLogisticsStats,
    getShipmentManifest,
    getShipments,
} from "../../sdk/api/shipment.api";
import type {
    ConfirmDeliveryPodRequest,
    CreateShipmentRequest,
    ShipmentFilterParams,
} from "../../sdk/types/shipment.types";
import { shipmentKeys } from "./queryKeys";

export const useShipments = (filter: ShipmentFilterParams = {}) =>
    useQuery({
        queryKey: shipmentKeys.list(filter),
        queryFn: ({ signal }) => getShipments(filter, signal),
        placeholderData: keepPreviousData,
    });

export const useShipmentManifest = (shipmentId: string | null) =>
    useQuery({
        queryKey: shipmentKeys.detail(shipmentId),
        queryFn: ({ signal }) => {
            if (shipmentId === null) {
                throw new Error("A shipment id is required to load the shipment manifest.");
            }
            return getShipmentManifest(shipmentId, signal);
        },
        enabled: shipmentId !== null,
    });

export const useLogisticsStats = () =>
    useQuery({
        queryKey: shipmentKeys.stats(),
        queryFn: ({ signal }) => getLogisticsStats(signal),
    });

export const useDispatchShipment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (request: CreateShipmentRequest) => dispatchShipment(request),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: shipmentKeys.all }),
    });
};

export const useConfirmDeliveryPod = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ shipmentId, request }: { shipmentId: string; request: ConfirmDeliveryPodRequest }) =>
            confirmDeliveryPod(shipmentId, request),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: shipmentKeys.all }),
    });
};
