import { api } from "../../../../config/api.config";
import type { PagedResult } from "../../../../config/api.types";
import type {
    BillingDashboardStats,
    Invoice,
    InvoiceFilterParams,
    IssueInvoiceRequest,
    RecordInvoicePaymentRequest,
} from "../types/invoice.types";

export const getInvoices = async (
    filter: InvoiceFilterParams = {},
    signal?: AbortSignal
): Promise<PagedResult<Invoice>> => {
    const { data } = await api.get<PagedResult<Invoice>>("/billings/invoices_pagination", {
        params: filter,
        signal,
    });
    return data;
};

export const getInvoiceDetails = async (invoiceId: string, signal?: AbortSignal): Promise<Invoice> => {
    const { data } = await api.get<Invoice>("/billings/invoice_details", {
        params: { id: invoiceId },
        signal,
    });
    return data;
};

export const getBillingStats = async (signal?: AbortSignal): Promise<BillingDashboardStats> => {
    const { data } = await api.get<BillingDashboardStats>("/billings/billing_stats", { signal });
    return data;
};

export const issueInvoice = async (request: IssueInvoiceRequest): Promise<void> => {
    await api.post("/billings/issue_invoice", request);
};

export const recordInvoicePayment = async (
    invoiceId: string,
    request: RecordInvoicePaymentRequest
): Promise<void> => {
    await api.post("/billings/record_payment", request, { params: { invoiceId } });
};
