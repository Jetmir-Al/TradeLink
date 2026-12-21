import type { InvoiceFilterParams } from "../../sdk/types/invoice.types";

export const billingKeys = {
    all: ["billing"] as const,
    lists: () => [...billingKeys.all, "list"] as const,
    list: (filter: InvoiceFilterParams) => [...billingKeys.lists(), filter] as const,
    details: () => [...billingKeys.all, "detail"] as const,
    detail: (invoiceId: string | null) => [...billingKeys.details(), invoiceId] as const,
    stats: () => [...billingKeys.all, "stats"] as const,
};
