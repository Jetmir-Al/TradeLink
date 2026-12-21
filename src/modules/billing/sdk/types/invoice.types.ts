import type { OrderDirection, PurchaseOrder } from "../../../orders/sdk/types/order.types";
import type { Tenant } from "../../../settings/sdk/types/tenant.types";

export const INVOICE_STATUS = {
    Draft: 1,
    Open: 2,
    Overdue: 3,
    Paid: 4,
    Voided: 5,
} as const;

export type InvoiceStatus = (typeof INVOICE_STATUS)[keyof typeof INVOICE_STATUS];

export type Invoice = {
    id: string;
    invoiceNumber: string;
    purchaseOrderId: string;
    purchaseOrder: PurchaseOrder;
    buyerTenantId: string;
    buyerTenant: Tenant;
    supplierTenantId: string;
    supplierTenant: Tenant;
    issueDate: string;
    dueDate: string;
    totalAmount: number;
    amountPaid: number;
    status: InvoiceStatus;
    wireReferenceNumber: string | null;
    paidAt: string | null;
};

export type InvoiceFilterParams = {
    status?: InvoiceStatus | null;
    direction?: OrderDirection;
    search?: string | null;
    page?: number;
    pageSize?: number;
};

export type IssueInvoiceRequest = {
    purchaseOrderId: string;
    netDays?: number;
};

export type RecordInvoicePaymentRequest = {
    amountPaid: number;
    wireReferenceNumber: string;
};

export type BillingDashboardStats = {
    openPayablesTotal: number;
    openReceivablesTotal: number;
    overdueTotal: number;
    paidThisMonthTotal: number;
};
