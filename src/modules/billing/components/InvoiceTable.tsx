import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger
} from '../../../components/ui/Dropdown/Dropdown';
import { ChevronDown as IconChevronDown, ChevronsUpDown as IconSort, CreditCard as IconCreditCard, Download as IconDownload, Eye as IconEye, MoreHorizontal as IconDots } from 'lucide-react';
import {
    INVOICE_STATUS_LABELS,
    INVOICE_STATUS_TONES,
    invoiceDisplayStatus,
    invoiceDueBadge
} from '../../../data/invoices';
import type { Invoice } from '../../../data/invoices';
import { formatCurrency, formatDate } from '../../../utils/format';
import type { InvoiceSortKey, SortDirection } from '../utils/billingView';
import styles from './styles/InvoiceTable.module.css';

type InvoiceTableProps = {
    invoices: Invoice[];
    sortKey: InvoiceSortKey;
    sortDirection: SortDirection;
    onSort: (key: InvoiceSortKey) => void;
    onView: (invoice: Invoice) => void;
    onPay: (invoice: Invoice) => void;
    onDownloadPdf: (invoice: Invoice) => void;
};

const InvoiceTable = ({
    invoices,
    sortKey,
    sortDirection,
    onSort,
    onView,
    onPay,
    onDownloadPdf
}: InvoiceTableProps) => {
    const sortableHeader = (key: InvoiceSortKey, label: string, numeric = false) => (
        <th
            scope="col"
            aria-sort={sortKey === key ? sortDirection : undefined}
            className={numeric ? styles.numCol : undefined}
        >
            <button type="button" className={styles.sortButton} onClick={() => onSort(key)}>
                {label}
                <IconSort size={14} className={styles.sortNeutral} />
                <IconChevronDown size={14} className={styles.sortActive} />
            </button>
        </th>
    );

    return (
        <div className={styles.tableScroll} role="region" aria-labelledby="invoice-table-caption" tabIndex={0}>
            <table className={styles.table}>
                <caption id="invoice-table-caption" className={styles.srOnly}>
                    Invoice ledger with sortable columns, due-date badges, status, and row actions
                </caption>
                <thead>
                    <tr>
                        {sortableHeader('id', 'Invoice #')}
                        <th scope="col">Linked PO #</th>
                        <th scope="col">Trading Partner</th>
                        {sortableHeader('issued', 'Issue Date')}
                        {sortableHeader('due', 'Due Date')}
                        {sortableHeader('amount', 'Amount', true)}
                        <th scope="col">Status</th>
                        <th scope="col">
                            <span className={styles.srOnly}>Actions</span>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {invoices.map((invoice) => {
                        const status = invoiceDisplayStatus(invoice);
                        const due = invoiceDueBadge(invoice);
                        const payable = status === 'open' || status === 'overdue';
                        return (
                            <tr key={invoice.id} data-overdue={status === 'overdue' || undefined}>
                                <th scope="row" className={styles.rowHead}>
                                    <button
                                        type="button"
                                        className={`${styles.invoiceButton} order-number`}
                                        onClick={() => onView(invoice)}
                                    >
                                        {invoice.id}
                                    </button>
                                    <span className={styles.description}>{invoice.description}</span>
                                </th>
                                <td className="order-number">{invoice.poId ?? '—'}</td>
                                <td>
                                    <span className={styles.partner} title={invoice.partner}>
                                        {invoice.partner}
                                    </span>
                                </td>
                                <td className={`${styles.dateCell} font-mono`}>{formatDate(invoice.issuedOn)}</td>
                                <td className={styles.dueCell}>
                                    <span className="font-mono">{formatDate(invoice.dueOn)}</span>
                                    <StatusBadge tone={due.tone} className={styles.dueBadge}>
                                        {due.label}
                                    </StatusBadge>
                                </td>
                                <td className={`${styles.numCol} price-tag`}>{formatCurrency(invoice.amount)}</td>
                                <td>
                                    <StatusBadge tone={INVOICE_STATUS_TONES[status]}>
                                        {INVOICE_STATUS_LABELS[status]}
                                    </StatusBadge>
                                </td>
                                <td className={styles.actionsCell}>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <button
                                                type="button"
                                                className={styles.menuTrigger}
                                                aria-label={`Actions for ${invoice.id}`}
                                            >
                                                <IconDots size={18} />
                                            </button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem className={styles.menuItem} onSelect={() => onView(invoice)}>
                                                <IconEye size={16} />
                                                View Invoice
                                            </DropdownMenuItem>
                                            {payable ? (
                                                <DropdownMenuItem className={styles.menuItem} onSelect={() => onPay(invoice)}>
                                                    <IconCreditCard size={16} />
                                                    Record / Submit Payment
                                                </DropdownMenuItem>
                                            ) : null}
                                            <DropdownMenuItem
                                                className={styles.menuItem}
                                                onSelect={() => onDownloadPdf(invoice)}
                                            >
                                                <IconDownload size={16} />
                                                Download PDF
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};

export default InvoiceTable;