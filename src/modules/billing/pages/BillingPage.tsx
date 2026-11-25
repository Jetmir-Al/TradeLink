import { useState } from 'react';
import Button from '../../../components/ui/Button/Button';
import { useToast } from '../../../components/ui/Toast/toastContext';
import { IconDownload, IconSearch } from '../../../components/ui/Icons/Icons';
import { COMPANY } from '../../../data/analytics';
import { INVOICES, billingSummary } from '../../../data/invoices';
import type { Invoice } from '../../../data/invoices';
import BillingSummaryCards from '../components/BillingSummaryCards';
import InvoicePaymentDialog from '../components/InvoicePaymentDialog';
import type { PaymentSubmission } from '../components/InvoicePaymentDialog';
import InvoiceTable from '../components/InvoiceTable';
import { downloadInvoicePdf, downloadStatementCsv } from '../utils/billingDocs';
import { compareInvoices, matchesPill, SORT_LABELS, STATUS_PILLS } from '../utils/billingView';
import type { InvoiceSortKey, SortDirection, StatusPill } from '../utils/billingView';
import styles from './styles/BillingPage.module.css';

const BillingPage = () => {
    const { notify } = useToast();
    const [invoices, setInvoices] = useState<Invoice[]>(() => INVOICES.map((invoice) => ({ ...invoice })));
    const [pill, setPill] = useState<StatusPill>('all');
    const [query, setQuery] = useState('');
    const [sortKey, setSortKey] = useState<InvoiceSortKey>('due');
    const [sortDirection, setSortDirection] = useState<SortDirection>('ascending');
    const [viewId, setViewId] = useState<string | null>(null);
    const [announcement, setAnnouncement] = useState('');

    const summary = billingSummary(invoices);

    const normalizedQuery = query.trim().toLowerCase();
    const base = invoices.filter((invoice) => {
        if (!normalizedQuery) return true;
        return (
            invoice.id.toLowerCase().includes(normalizedQuery) ||
            (invoice.poId ?? '').toLowerCase().includes(normalizedQuery) ||
            invoice.partner.toLowerCase().includes(normalizedQuery)
        );
    });

    const pillCounts = STATUS_PILLS.map((entry) => ({
        ...entry,
        count: base.filter((invoice) => matchesPill(invoice, entry.value)).length
    }));

    const rows = base
        .filter((invoice) => matchesPill(invoice, pill))
        .sort((a, b) => compareInvoices(a, b, sortKey) * (sortDirection === 'ascending' ? 1 : -1));

    const viewInvoice = invoices.find((invoice) => invoice.id === viewId) ?? null;
    const billedOnPo = viewInvoice?.poId
        ? invoices
              .filter((invoice) => invoice.poId === viewInvoice.poId && invoice.status !== 'draft')
              .reduce((sum, invoice) => sum + invoice.amount, 0)
        : 0;
    const hasFilters = normalizedQuery !== '' || pill !== 'all';

    const handleSort = (key: InvoiceSortKey) => {
        const direction: SortDirection =
            sortKey === key && sortDirection === 'ascending' ? 'descending' : 'ascending';
        setSortKey(key);
        setSortDirection(direction);
        setAnnouncement(`Sorted by ${SORT_LABELS[key]}, ${direction}, ${rows.length} invoices`);
    };

    const handlePay = (invoice: Invoice, payment: PaymentSubmission) => {
        const previous = { ...invoice };
        setInvoices((current) =>
            current.map((entry) =>
                entry.id === invoice.id
                    ? {
                          ...entry,
                          status: 'paid',
                          paidOn: '2026-11-24',
                          method: payment.method,
                          reference: payment.reference
                      }
                    : entry
            )
        );
        setViewId(null);
        setAnnouncement(`${invoice.id} marked as paid`);
        notify({
            title: `${invoice.id} marked as paid`,
            description: `${payment.method} reference ${payment.reference} recorded. Credit line released.`,
            tone: 'success',
            action: {
                label: 'Undo',
                onAction: () =>
                    setInvoices((current) => current.map((entry) => (entry.id === invoice.id ? previous : entry)))
            }
        });
    };

    const handleDownloadPdf = (invoice: Invoice) => {
        downloadInvoicePdf(invoice);
        notify({
            title: 'PDF invoice downloaded',
            description: `${invoice.id}.pdf saved to your device.`,
            tone: 'info'
        });
    };

    const handleExport = () => {
        downloadStatementCsv(rows);
        notify({
            title: 'Statement exported',
            description: `${rows.length} invoices exported to CSV with status and payment references.`,
            tone: 'info'
        });
    };

    const clearFilters = () => {
        setQuery('');
        setPill('all');
        setAnnouncement(`Filters cleared, ${invoices.length} invoices shown`);
    };

    return (
        <section className={styles.page} aria-labelledby="billing-title">
            <header className={styles.header}>
                <div className={styles.heading}>
                    <p className={styles.eyebrow}>Finance</p>
                    <h1 id="billing-title" className={styles.title}>
                        Invoices &amp; Billing
                    </h1>
                    <p className={styles.subtitle}>
                        Statements, corporate credit terms, and payment tracking across your trading network
                    </p>
                </div>
            </header>

            <BillingSummaryCards summary={summary} creditLimit={COMPANY.creditLimit} />

            <div className={styles.tabs} role="group" aria-label="Filter invoices by status">
                {pillCounts.map((entry) => (
                    <button
                        key={entry.value}
                        type="button"
                        className={styles.tab}
                        aria-pressed={pill === entry.value}
                        onClick={() => setPill(entry.value)}
                    >
                        {entry.label}
                        <span className={`${styles.tabCount} font-mono`}>{entry.count}</span>
                    </button>
                ))}
            </div>

            <div className={styles.toolbarCard}>
                <div className={styles.toolbar} role="group" aria-label="Search invoices and export statement">
                    <div className={styles.searchWrap}>
                        <IconSearch size={16} className={styles.searchIcon} />
                        <input
                            type="search"
                            className={styles.searchInput}
                            placeholder="Search Invoice # or PO #..."
                            aria-label="Search invoices"
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                        />
                    </div>
                    <Button variant="secondary" size="sm" onClick={handleExport} disabled={rows.length === 0}>
                        <IconDownload size={16} />
                        Export Statement (CSV)
                    </Button>
                    <span className={styles.count}>
                        <span className="font-mono">{rows.length}</span> of{' '}
                        <span className="font-mono">{invoices.length}</span> invoices
                    </span>
                </div>
            </div>

            {rows.length === 0 ? (
                <div className={styles.empty} role="status">
                    <p className={styles.emptyTitle}>No invoices match your filters.</p>
                    <p className={styles.emptyText}>
                        Try a different invoice or PO number, or widen the status filter.
                    </p>
                    <Button variant="secondary" onClick={clearFilters}>
                        Clear filters
                    </Button>
                </div>
            ) : (
                <InvoiceTable
                    invoices={rows}
                    sortKey={sortKey}
                    sortDirection={sortDirection}
                    onSort={handleSort}
                    onView={(invoice) => setViewId(invoice.id)}
                    onPay={(invoice) => setViewId(invoice.id)}
                    onDownloadPdf={handleDownloadPdf}
                />
            )}

            {hasFilters && rows.length > 0 ? (
                <div className={styles.clearRow}>
                    <Button variant="ghost" size="sm" onClick={clearFilters}>
                        Clear filters
                    </Button>
                </div>
            ) : null}

            <p role="status" className={styles.srOnly}>
                {announcement}
            </p>

            <InvoicePaymentDialog
                invoice={viewInvoice}
                billedOnPo={billedOnPo}
                onClose={() => setViewId(null)}
                onPay={handlePay}
                onDownloadPdf={handleDownloadPdf}
            />
        </section>
    );
};

export default BillingPage;