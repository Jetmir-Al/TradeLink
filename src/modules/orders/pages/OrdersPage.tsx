import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import Button from '../../../components/ui/Button/Button';
import { useToast } from '../../../components/ui/Toast/toastContext';
import { Copy as IconReorder, Download as IconDownload, Plus as IconPlus, Search as IconSearch, X as IconX } from 'lucide-react';
import { PURCHASE_ORDERS } from '../../../data/orders';
import type { PoStatus, PurchaseOrder } from '../../../data/orders';
import { writeDraft } from '../../quick-order/utils/orderDraft';
import OrderInspectorDialog from '../components/OrderInspectorDialog';
import OrdersTable from '../components/OrdersTable';
import { downloadOrdersCsv } from '../utils/exportCsv';
import {
    compareOrders,
    DATE_RANGE_LABELS,
    matchesDateRange,
    matchesTab,
    SORT_LABELS,
    STATUS_TABS
} from '../utils/ordersView';
import type { DateRange, OrdersSortKey, SortDirection, StatusTab } from '../utils/ordersView';
import styles from './styles/OrdersPage.module.css';

const OrdersPage = () => {
    const navigate = useNavigate();
    const { notify } = useToast();
    const [orders, setOrders] = useState<PurchaseOrder[]>(() => PURCHASE_ORDERS.map((order) => ({ ...order })));
    const [tab, setTab] = useState<StatusTab>('all');
    const [query, setQuery] = useState('');
    const [dateRange, setDateRange] = useState<DateRange>('90d');
    const [sortKey, setSortKey] = useState<OrdersSortKey>('date');
    const [sortDirection, setSortDirection] = useState<SortDirection>('descending');
    const [selectedIds, setSelectedIds] = useState<ReadonlySet<string>>(new Set());
    const [inspectId, setInspectId] = useState<string | null>(null);
    const [announcement, setAnnouncement] = useState('');

    const normalizedQuery = query.trim().toLowerCase();
    const base = orders.filter((order) => {
        const matchesQuery =
            !normalizedQuery ||
            order.id.toLowerCase().includes(normalizedQuery) ||
            order.reference.toLowerCase().includes(normalizedQuery) ||
            order.supplier.toLowerCase().includes(normalizedQuery);
        return matchesQuery && matchesDateRange(order, dateRange);
    });

    const tabCounts = STATUS_TABS.map((entry) => ({
        ...entry,
        count: base.filter((order) => matchesTab(order, entry.value)).length
    }));

    const rows = base
        .filter((order) => matchesTab(order, tab))
        .sort((a, b) => compareOrders(a, b, sortKey) * (sortDirection === 'ascending' ? 1 : -1));

    const selectedOrders = orders.filter((order) => selectedIds.has(order.id));
    const inspectOrder = orders.find((order) => order.id === inspectId) ?? null;
    const hasFilters = normalizedQuery !== '' || tab !== 'all' || dateRange !== '90d';

    const handleSort = (key: OrdersSortKey) => {
        const direction: SortDirection =
            sortKey === key && sortDirection === 'ascending' ? 'descending' : 'ascending';
        setSortKey(key);
        setSortDirection(direction);
        setAnnouncement(`Sorted by ${SORT_LABELS[key]}, ${direction}, ${rows.length} orders`);
    };

    const toggleRow = (id: string) => {
        setSelectedIds((current) => {
            const next = new Set(current);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };

    const toggleAll = () => {
        const allVisible = rows.length > 0 && rows.every((order) => selectedIds.has(order.id));
        setSelectedIds((current) => {
            const next = new Set(current);
            for (const order of rows) {
                if (allVisible) next.delete(order.id);
                else next.add(order.id);
            }
            return next;
        });
    };

    const setStatus = (id: string, status: PoStatus) => {
        setOrders((current) => current.map((order) => (order.id === id ? { ...order, status } : order)));
    };

    const handleApprove = (order: PurchaseOrder) => {
        const previous = order.status;
        setStatus(order.id, 'processing');
        setAnnouncement(`${order.id} approved, now processing`);
        notify({
            title: `${order.id} approved`,
            description: `${order.supplier} will begin processing immediately.`,
            tone: 'success',
            action: { label: 'Undo', onAction: () => setStatus(order.id, previous) }
        });
    };

    const handleCancel = (order: PurchaseOrder) => {
        const previous = order.status;
        setStatus(order.id, 'cancelled');
        setAnnouncement(`${order.id} cancelled`);
        notify({
            title: `${order.id} cancelled`,
            description: 'The supplier has been notified to halt fulfillment.',
            tone: 'warning',
            action: { label: 'Undo', onAction: () => setStatus(order.id, previous) }
        });
    };

    const loadIntoQuickOrder = (lines: Array<{ sku: string; qty: number }>, title: string, description: string) => {
        writeDraft(lines);
        setInspectId(null);
        navigate('/quick-order');
        notify({ title, description, tone: 'success' });
    };

    const handleDuplicate = (order: PurchaseOrder) => {
        loadIntoQuickOrder(
            order.lines,
            `${order.id} loaded into Quick Order`,
            `${order.lines.length} SKUs copied to a new order matrix.`
        );
    };

    const handleReorderSelected = () => {
        const merged = new Map<string, number>();
        for (const order of selectedOrders) {
            for (const line of order.lines) {
                merged.set(line.sku, (merged.get(line.sku) ?? 0) + line.qty);
            }
        }
        const lines = [...merged].map(([sku, qty]) => ({ sku, qty }));
        loadIntoQuickOrder(
            lines,
            `${selectedOrders.length} orders merged into Quick Order`,
            `${lines.length} unique SKUs queued in a new order matrix.`
        );
    };

    const handleExportCsv = () => {
        downloadOrdersCsv(selectedOrders);
        notify({
            title: 'CSV export downloaded',
            description: `${selectedOrders.length} purchase orders exported with totals and status.`,
            tone: 'info'
        });
    };

    const clearFilters = () => {
        setQuery('');
        setTab('all');
        setDateRange('90d');
        setAnnouncement(`Filters cleared, ${orders.length} orders shown`);
    };

    return (
        <section className={styles.page} aria-labelledby="orders-title">
            <header className={styles.header}>
                <div className={styles.heading}>
                    <p className={styles.eyebrow}>Procurement</p>
                    <h1 id="orders-title" className={styles.title}>
                        Purchase Orders
                    </h1>
                    <p className={styles.subtitle}>
                        Track approvals, fulfillment, and spend across every supplier
                    </p>
                </div>
                <Button asChild>
                    <Link to="/quick-order">
                        <IconPlus size={18} />
                        New Quick Order
                    </Link>
                </Button>
            </header>

            <div className={styles.tabs} role="group" aria-label="Filter orders by status">
                {tabCounts.map((entry) => (
                    <button
                        key={entry.value}
                        type="button"
                        className={styles.tab}
                        aria-pressed={tab === entry.value}
                        onClick={() => setTab(entry.value)}
                    >
                        {entry.label}
                        <span className={`${styles.tabCount} font-mono`}>{entry.count}</span>
                    </button>
                ))}
            </div>

            <div className={styles.toolbarCard}>
                <div className={styles.toolbar} role="group" aria-label="Search and filter orders">
                    <div className={styles.searchWrap}>
                        <IconSearch size={16} className={styles.searchIcon} />
                        <input
                            type="search"
                            className={styles.searchInput}
                            placeholder="Filter by PO #, Reference, or Supplier..."
                            aria-label="Search purchase orders"
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                        />
                    </div>
                    <select
                        className={styles.dateSelect}
                        aria-label="Filter by date range"
                        value={dateRange}
                        onChange={(event) => setDateRange(event.target.value as DateRange)}
                    >
                        {(Object.entries(DATE_RANGE_LABELS) as Array<[DateRange, string]>).map(([value, label]) => (
                            <option key={value} value={value}>
                                {label}
                            </option>
                        ))}
                    </select>
                    <span className={styles.count}>
                        <span className="font-mono">{rows.length}</span> of{' '}
                        <span className="font-mono">{orders.length}</span> orders
                    </span>
                </div>

                {selectedOrders.length > 0 ? (
                    <div className={styles.bulkBar} role="group" aria-label="Bulk actions">
                        <span className={styles.bulkCount}>
                            <span className="font-mono">{selectedOrders.length}</span> selected
                        </span>
                        <Button variant="secondary" size="sm" onClick={handleExportCsv}>
                            <IconDownload size={16} />
                            Export Selected CSV
                        </Button>
                        <Button variant="secondary" size="sm" onClick={handleReorderSelected}>
                            <IconReorder size={16} />
                            Reorder Selected
                        </Button>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedIds(new Set())}
                            aria-label="Clear selection"
                        >
                            <IconX size={16} />
                            Clear
                        </Button>
                    </div>
                ) : null}
            </div>

            {rows.length === 0 ? (
                <div className={styles.empty} role="status">
                    <p className={styles.emptyTitle}>No orders match your filters.</p>
                    <p className={styles.emptyText}>
                        Try a different PO number, reference, or widen the status and date filters.
                    </p>
                    <Button variant="secondary" onClick={clearFilters}>
                        Clear filters
                    </Button>
                </div>
            ) : (
                <OrdersTable
                    orders={rows}
                    selectedIds={selectedIds}
                    sortKey={sortKey}
                    sortDirection={sortDirection}
                    onSort={handleSort}
                    onToggleRow={toggleRow}
                    onToggleAll={toggleAll}
                    onInspect={(order) => setInspectId(order.id)}
                    onApprove={handleApprove}
                    onDuplicate={handleDuplicate}
                    onCancel={handleCancel}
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

            <OrderInspectorDialog
                order={inspectOrder}
                onClose={() => setInspectId(null)}
                onReorder={handleDuplicate}
            />
        </section>
    );
};

export default OrdersPage;