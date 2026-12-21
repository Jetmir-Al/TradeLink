import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
    getBillingStats,
    getInvoiceDetails,
    getInvoices,
    issueInvoice,
    recordInvoicePayment,
} from "../../sdk/api/invoice.api";
import type {
    InvoiceFilterParams,
    IssueInvoiceRequest,
    RecordInvoicePaymentRequest,
} from "../../sdk/types/invoice.types";
import { billingKeys } from "./queryKeys";

export const useInvoices = (filter: InvoiceFilterParams = {}) =>
    useQuery({
        queryKey: billingKeys.list(filter),
        queryFn: ({ signal }) => getInvoices(filter, signal),
        placeholderData: keepPreviousData,
    });

export const useInvoiceDetails = (invoiceId: string | null) =>
    useQuery({
        queryKey: billingKeys.detail(invoiceId),
        queryFn: ({ signal }) => {
            if (invoiceId === null) {
                throw new Error("An invoice id is required to load invoice details.");
            }
            return getInvoiceDetails(invoiceId, signal);
        },
        enabled: invoiceId !== null,
    });

export const useBillingStats = () =>
    useQuery({
        queryKey: billingKeys.stats(),
        queryFn: ({ signal }) => getBillingStats(signal),
    });

export const useIssueInvoice = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (request: IssueInvoiceRequest) => issueInvoice(request),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: billingKeys.all }),
    });
};

export const useRecordInvoicePayment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ invoiceId, request }: { invoiceId: string; request: RecordInvoicePaymentRequest }) =>
            recordInvoicePayment(invoiceId, request),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: billingKeys.all }),
    });
};
