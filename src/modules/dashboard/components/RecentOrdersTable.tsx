import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import Button from '../../../components/ui/Button/Button';
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge';
import { useToast } from '../../../components/ui/Toast/toastContext';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger
} from '../../../components/ui/Dropdown/Dropdown';
import { ArrowRight as IconArrowRight, ChevronDown as IconChevronDown, ChevronsUpDown as IconSort, Copy as IconReorder, Download as IconDownload, Eye as IconEye, MoreHorizontal as IconDots, Search as IconSearch } from 'lucide-react';
import { PO_STATUS_LABELS, PURCHASE_ORDERS, poTotal } from '../../../data/orders';
import type { PoStatus, PurchaseOrder } from '../../../data/orders';
import { formatCurrency, formatDate } from '../../../utils/format';
import { writeDraft } from '../../quick-order/utils/orderDraft';
import { downloadInvoice } from '../../../utils/orderDocuments';
import OrderDetailDrawer from './OrderDetailDrawer';
import styles from './styles/RecentOrdersTable.module.css';

const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

const STATUS_TONES: Record<PoStatus, 'success' | 'info' | 'warning' | 'danger'> = {
    delivered: 'success',
    'in-transit': 'info',
    processing: 'info',
    'pending-approval': 'warning',
    cancelled: 'danger'
};

type SortKey = 'id' | 'supplier' | 'items' | 'total';
type SortDirection = 'ascending' | 'descending';
type StatusFilter = 'all' | PoStatus;

const SORT_LABELS: Record<SortKey, string> = {
    id: 'PO number',
    supplier: 'supplier',
    items: 'item count',
    total: 'total'
};

const compareRows = (a: PurchaseOrder, b: PurchaseOrder, key: SortKey): number => {
    if (key === 'items') return a.lines.length - b.lines.length;
    if (key === 'total') return poTotal(a) - poTotal(b);
    return collator.compare(a[key], b[key]);
};

const RecentOrdersTable = () => {
    const navigate = useNavigate();
    const { notify } = useToast();
    const [query, setQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
    const [sortKey, setSortKey] = useState<SortKey>('id');
    const [sortDirection, setSortDirection] = useState<SortDirection>('descending');
    const [announcement, setAnnouncement] = useState('');
    const [selectedOrder, setSelectedOrder] = useState<PurchaseOrder | null>(null);

    const normalizedQuery = query.trim().toLowerCase();
    const rows = PURCHASE_ORDERS.filter((order) => {
        const matchesQuery =
            !normalizedQuery ||
            order.id.toLowerCase().includes(normalizedQuery) ||
            order.supplier.toLowerCase().includes(normalizedQuery);
        const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
        return matchesQuery && matchesStatus;
    }).sort((a, b) => compareRows(a, b, sortKey) * (sortDirection === 'ascending' ? 1 : -1));

    const handleSort = (key: SortKey) => {
        const direction: SortDirection =
            sortKey === key && sortDirection === 'ascending' ? 'descending' : 'ascending';
        setSortKey(key);
        setSortDirection(direction);
        setAnnouncement(`Sorted by ${SORT_LABELS[key]}, ${direction}, ${rows.length} rows`);
    };

    const handleReorder = (order: PurchaseOrder) => {
        writeDraft(order.lines);
        setSelectedOrder(null);
        navigate('/quick-order');
        notify({
            title: `${order.id} loaded into Quick Order`,
            description: `${order.lines.length} SKUs copied to a new order matrix.`,
            tone: 'success'
        });
    };

    const handleDownload = (order: PurchaseOrder) => {
        downloadInvoice(order);
        notify({
            title: 'Invoice downloaded',
            description: `${order.id}-invoice.txt saved to your device.`,
            tone: 'info'
        });
    };

    const clearFilters = () => {
        setQuery('');
        setStatusFilter('all');
    };

    const sortableHeader = (key: SortKey, label: string, numeric = false) => (
        <th
            scope="col"
            aria-sort={sortKey === key ? sortDirection : undefined}
            className={numeric ? styles.numCol : undefined}
        >
            <button type="button" className={styles.sortButton} onClick={() => handleSort(key)}>
                {label}
                <IconSort size={14} className={styles.sortNeutral} />
                <IconChevronDown size={14} className={styles.sortActive} />
            </button>
        </th>
    );

    return (
        <article className={styles.card} aria-labelledby="recent-orders-caption">
            <header className={styles.header}>
                <h2 id="recent-orders-title" className={styles.title}>
                    Recent Purchase Orders
                </h2>
                <div className={styles.toolbar} role="group" aria-label="Filter purchase orders">
                    <div className={styles.searchWrap}>
                        <IconSearch size={16} className={styles.searchIcon} />
                        <input
                            type="search"
                            className={styles.searchInput}
                            placeholder="Search PO or supplier"
                            aria-label="Search purchase orders"
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                        />
                    </div>
                    <select
                        className={styles.statusSelect}
                        aria-label="Filter by status"
                        value={statusFilter}
                        onChange={(event) => setStatusFilter(event.target.value as StatusFilter)}
                    >
                        <option value="all">All statuses</option>
                        {(Object.keys(PO_STATUS_LABELS) as PoStatus[]).map((status) => (
                            <option key={status} value={status}>
                                {PO_STATUS_LABELS[status]}
                            </option>
                        ))}
                    </select>
                </div>
            </header>

            <div className={styles.tableScroll} role="region" aria-labelledby="recent-orders-caption" tabIndex={0}>
                <table className={styles.table}>
                    <caption id="recent-orders-caption" className={styles.srOnly}>
                        Recent purchase orders with sortable columns, status, and row actions
                    </caption>
                    <thead>
                        <tr>
                            {sortableHeader('id', 'PO Number')}
                            {sortableHeader('supplier', 'Supplier')}
                            {sortableHeader('items', 'Items', true)}
                            {sortableHeader('total', 'Total', true)}
                            <th scope="col">Status</th>
                            <th scope="col">
                                <span className={styles.srOnly}>Actions</span>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {rows.length === 0 ? (
                            <tr>
                                <td colSpan={6} className={styles.emptyCell}>
                                    <p className={styles.emptyText}>No orders match your filters.</p>
                                    <Button variant="secondary" size="sm" onClick={clearFilters}>
                                        Clear filters
                                    </Button>
                                </td>
                            </tr>
                        ) : (
                            rows.map((order) => (
                                <tr key={order.id}>
                                    <th scope="row" className={styles.rowHead}>
                                        <button
                                            type="button"
                                            className={`${styles.poButton} order-number`}
                                            onClick={() => setSelectedOrder(order)}
                                        >
                                            {order.id}
                                        </button>
                                        <span className={styles.poDate}>{formatDate(order.submittedOn)}</span>
                                    </th>
                                    <td>
                                        <span className={styles.supplier}>{order.supplier}</span>
                                    </td>
                                    <td className={`${styles.numCol} font-mono`}>{order.lines.length} SKUs</td>
                                    <td className={`${styles.numCol} price-tag`}>{formatCurrency(poTotal(order))}</td>
                                    <td>
                                        <StatusBadge tone={STATUS_TONES[order.status]}>
                                            {PO_STATUS_LABELS[order.status]}
                                        </StatusBadge>
                                    </td>
                                    <td className={styles.actionsCell}>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <button
                                                    type="button"
                                                    className={styles.menuTrigger}
                                                    aria-label={`Actions for ${order.id}`}
                                                >
                                                    <IconDots size={18} />
                                                </button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem
                                                    className={styles.menuItem}
                                                    onSelect={() => setSelectedOrder(order)}
                                                >
                                                    <IconEye size={16} />
                                                    View Details
                                                </DropdownMenuItem>
                                                <DropdownMenuItem
                                                    className={styles.menuItem}
                                                    onSelect={() => handleReorder(order)}
                                                >
                                                    <IconReorder size={16} />
                                                    Reorder
                                                </DropdownMenuItem>
                                                <DropdownMenuItem
                                                    className={styles.menuItem}
                                                    onSelect={() => handleDownload(order)}
                                                >
                                                    <IconDownload size={16} />
                                                    Download Invoice
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <footer className={styles.footer}>
                <span className={styles.count}>
                    Showing {rows.length} of {PURCHASE_ORDERS.length} orders
                </span>
                <Link to="/purchase-orders" className={styles.viewAll}>
                    View all
                    <IconArrowRight size={16} />
                </Link>
            </footer>

            <p role="status" className={styles.srOnly}>
                {announcement}
            </p>

            <OrderDetailDrawer
                order={selectedOrder}
                onClose={() => setSelectedOrder(null)}
                onReorder={handleReorder}
                onDownload={handleDownload}
            />
        </article>
    );
};

export default RecentOrdersTable;