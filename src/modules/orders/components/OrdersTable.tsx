import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from '../../../components/ui/Dropdown/Dropdown';
import { Check as IconCheck, ChevronDown as IconChevronDown, ChevronsUpDown as IconSort, Copy as IconReorder, Eye as IconEye, MoreHorizontal as IconDots, X as IconX } from 'lucide-react';
import { PO_STATUS_LABELS, poTotal } from '../../../data/orders';
import type { PurchaseOrder } from '../../../data/orders';
import { formatCurrency, formatDate } from '../../../utils/format';
import { STATUS_TONES } from '../utils/ordersView';
import type { OrdersSortKey, SortDirection } from '../utils/ordersView';
import styles from './styles/OrdersTable.module.css';

type OrdersTableProps = {
    orders: PurchaseOrder[];
    selectedIds: ReadonlySet<string>;
    sortKey: OrdersSortKey;
    sortDirection: SortDirection;
    onSort: (key: OrdersSortKey) => void;
    onToggleRow: (id: string) => void;
    onToggleAll: () => void;
    onInspect: (order: PurchaseOrder) => void;
    onApprove: (order: PurchaseOrder) => void;
    onDuplicate: (order: PurchaseOrder) => void;
    onCancel: (order: PurchaseOrder) => void;
};

const OrdersTable = ({
    orders,
    selectedIds,
    sortKey,
    sortDirection,
    onSort,
    onToggleRow,
    onToggleAll,
    onInspect,
    onApprove,
    onDuplicate,
    onCancel
}: OrdersTableProps) => {
    const visibleSelected = orders.filter((order) => selectedIds.has(order.id)).length;
    const allSelected = orders.length > 0 && visibleSelected === orders.length;

    const sortableHeader = (key: OrdersSortKey, label: string, numeric = false) => (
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
        <div className={styles.tableScroll} role="region" aria-labelledby="orders-table-caption" tabIndex={0}>
            <table className={styles.table}>
                <caption id="orders-table-caption" className={styles.srOnly}>
                    Purchase orders with selection, sortable columns, status, and row actions
                </caption>
                <thead>
                    <tr>
                        <th scope="col" className={styles.checkCol}>
                            <input
                                type="checkbox"
                                className={styles.checkbox}
                                checked={allSelected}
                                ref={(el) => {
                                    if (el) el.indeterminate = visibleSelected > 0 && !allSelected;
                                }}
                                aria-label="Select all visible orders"
                                onChange={onToggleAll}
                            />
                        </th>
                        {sortableHeader('id', 'PO Number')}
                        {sortableHeader('date', 'Order Date')}
                        {sortableHeader('supplier', 'Supplier')}
                        <th scope="col">Terms</th>
                        <th scope="col" className={styles.numCol}>
                            Line Items
                        </th>
                        {sortableHeader('total', 'Total Value', true)}
                        <th scope="col">Status</th>
                        <th scope="col">
                            <span className={styles.srOnly}>Actions</span>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {orders.map((order) => {
                        const selected = selectedIds.has(order.id);
                        const cancellable =
                            order.status !== 'cancelled' && order.status !== 'delivered';
                        return (
                            <tr key={order.id} data-selected={selected || undefined}>
                                <td className={styles.checkCol}>
                                    <input
                                        type="checkbox"
                                        className={styles.checkbox}
                                        checked={selected}
                                        aria-label={`Select ${order.id}`}
                                        onChange={() => onToggleRow(order.id)}
                                    />
                                </td>
                                <th scope="row" className={styles.rowHead}>
                                    <button
                                        type="button"
                                        className={`${styles.poButton} order-number`}
                                        onClick={() => onInspect(order)}
                                    >
                                        {order.id}
                                    </button>
                                    <span className={styles.reference}>{order.reference}</span>
                                </th>
                                <td className={styles.dateCell}>{formatDate(order.submittedOn)}</td>
                                <td>
                                    <span className={styles.supplier} title={order.supplier}>
                                        {order.supplier}
                                    </span>
                                </td>
                                <td className={styles.termsCell}>{order.terms}</td>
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
                                                onSelect={() => onInspect(order)}
                                            >
                                                <IconEye size={16} />
                                                Inspect PO
                                            </DropdownMenuItem>
                                            {order.status === 'pending-approval' ? (
                                                <DropdownMenuItem
                                                    className={styles.menuItem}
                                                    onSelect={() => onApprove(order)}
                                                >
                                                    <IconCheck size={16} />
                                                    Approve Order
                                                </DropdownMenuItem>
                                            ) : null}
                                            <DropdownMenuItem
                                                className={styles.menuItem}
                                                onSelect={() => onDuplicate(order)}
                                            >
                                                <IconReorder size={16} />
                                                Duplicate to Quick Order
                                            </DropdownMenuItem>
                                            {cancellable ? (
                                                <>
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem
                                                        className={`${styles.menuItem} ${styles.menuDanger}`}
                                                        onSelect={() => onCancel(order)}
                                                    >
                                                        <IconX size={16} />
                                                        Cancel PO
                                                    </DropdownMenuItem>
                                                </>
                                            ) : null}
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

export default OrdersTable;