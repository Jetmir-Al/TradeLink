import { ArrowLeftRight as IconCounter, Ban as IconClose, ChevronDown as IconSortActive, ChevronsUpDown as IconSort, ClipboardList as IconConvert, Eye as IconEye, MoreHorizontal as IconDots } from 'lucide-react';
import Button from '../../../components/ui/Button/Button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from '../../../components/ui/Dropdown/Dropdown';
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge';
import { RFQ_STATUS_LABELS, rfqQuotedTotal, rfqTargetTotal, rfqUnits } from '../../../data/rfq';
import type { Rfq } from '../../../data/rfq';
import { formatCurrency, formatDate, formatInteger } from '../../../utils/format';
import { expiryCaption, SORT_LABELS, STATUS_TONES } from '../utils/rfqView';
import type { RfqSortKey, SortDirection } from '../utils/rfqView';
import styles from './styles/RfqTable.module.css';

type RfqTableProps = {
    rfqs: Rfq[];
    sortKey: RfqSortKey;
    sortDirection: SortDirection;
    onSort: (key: RfqSortKey) => void;
    onReview: (rfq: Rfq) => void;
    onConvert: (rfq: Rfq) => void;
    onCounter: (rfq: Rfq) => void;
    onCloseRfq: (rfq: Rfq) => void;
};

const SortHeader = ({
    label,
    columnKey,
    sortKey,
    sortDirection,
    onSort,
    numeric
}: {
    label: string;
    columnKey: RfqSortKey;
    sortKey: RfqSortKey;
    sortDirection: SortDirection;
    onSort: (key: RfqSortKey) => void;
    numeric?: boolean;
}) => (
    <th scope="col" aria-sort={sortKey === columnKey ? sortDirection : undefined} className={numeric ? styles.numCol : undefined}>
        <button type="button" className={styles.sortButton} onClick={() => onSort(columnKey)}>
            {label}
            <IconSort size={14} className={styles.sortNeutral} />
            <IconSortActive size={14} className={styles.sortActive} />
            <span className={styles.srOnly}>
                {sortKey === columnKey ? `sorted ${sortDirection}` : 'not sorted'} — activate to sort by {SORT_LABELS[columnKey]}
            </span>
        </button>
    </th>
);

const RfqTable = ({ rfqs, sortKey, sortDirection, onSort, onReview, onConvert, onCounter, onCloseRfq }: RfqTableProps) => (
    <div className={styles.tableScroll} tabIndex={0} role="region" aria-label="Requests for quote table">
        <table className={styles.table}>
            <thead>
                <tr>
                    <SortHeader label="RFQ #" columnKey="id" sortKey={sortKey} sortDirection={sortDirection} onSort={onSort} />
                    <th scope="col">Subject / Project</th>
                    <th scope="col">Supplier</th>
                    <th scope="col">Line Items</th>
                    <SortHeader label="Target vs. Quoted" columnKey="value" sortKey={sortKey} sortDirection={sortDirection} onSort={onSort} numeric />
                    <SortHeader label="Valid Until" columnKey="expiry" sortKey={sortKey} sortDirection={sortDirection} onSort={onSort} />
                    <th scope="col">Status</th>
                    <th scope="col">
                        <span className={styles.srOnly}>Actions</span>
                    </th>
                </tr>
            </thead>
            <tbody>
                {rfqs.map((rfq) => {
                    const quoted = rfqQuotedTotal(rfq);
                    const expiry = expiryCaption(rfq);
                    const canNegotiate = rfq.status === 'quoted';
                    const canClose = rfq.status === 'awaiting' || rfq.status === 'quoted' || rfq.status === 'expired';
                    return (
                        <tr key={rfq.id}>
                            <th scope="row" className={styles.rowHead}>
                                <button type="button" className={`${styles.rfqButton} order-number`} onClick={() => onReview(rfq)}>
                                    {rfq.id}
                                </button>
                                <span className={styles.subtext}>Sent {formatDate(rfq.submittedOn)}</span>
                            </th>
                            <td>
                                <span className={styles.subject}>{rfq.subject}</span>
                            </td>
                            <td>
                                <span className={styles.supplier}>{rfq.supplier}</span>
                            </td>
                            <td className={styles.unitsCell}>
                                <span className={styles.unitsValue}>
                                    {rfq.lines.length} SKUs · {formatInteger(rfqUnits(rfq))} units
                                </span>
                            </td>
                            <td className={styles.numCol}>
                                <span className={styles.pricePair}>
                                    <span className={styles.priceLine}>
                                        <span className={styles.priceLabel}>Target</span>
                                        <span className="price-tag">{formatCurrency(rfqTargetTotal(rfq))}</span>
                                    </span>
                                    <span className={styles.priceLine}>
                                        <span className={styles.priceLabel}>Quoted</span>
                                        {quoted !== null ? (
                                            <span className={`${styles.quotedPrice} price-tag`}>{formatCurrency(quoted)}</span>
                                        ) : (
                                            <span className={styles.awaitingQuote}>Awaiting quote</span>
                                        )}
                                    </span>
                                </span>
                            </td>
                            <td className={styles.dateCell}>
                                <span className={styles.dateValue}>{formatDate(rfq.validUntil)}</span>
                                <span className={expiry.urgent ? styles.expiryUrgent : styles.subtext}>{expiry.text}</span>
                            </td>
                            <td>
                                <StatusBadge tone={STATUS_TONES[rfq.status]}>{RFQ_STATUS_LABELS[rfq.status]}</StatusBadge>
                            </td>
                            <td className={styles.actionsCell}>
                                <span className={styles.actionGroup}>
                                    <Button size="sm" variant={canNegotiate ? 'primary' : 'secondary'} onClick={() => onReview(rfq)}>
                                        {canNegotiate ? 'Review Quote' : 'View RFQ'}
                                    </Button>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <button type="button" className={styles.menuTrigger} aria-label={`Actions for ${rfq.id}`}>
                                                <IconDots size={18} />
                                            </button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem className={styles.menuItem} onSelect={() => onReview(rfq)}>
                                                <IconEye size={16} />
                                                View Details
                                            </DropdownMenuItem>
                                            {canNegotiate ? (
                                                <>
                                                    <DropdownMenuItem className={styles.menuItem} onSelect={() => onConvert(rfq)}>
                                                        <IconConvert size={16} />
                                                        Convert to PO
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem className={styles.menuItem} onSelect={() => onCounter(rfq)}>
                                                        <IconCounter size={16} />
                                                        Counter-Offer
                                                    </DropdownMenuItem>
                                                </>
                                            ) : null}
                                            {canClose ? (
                                                <>
                                                    <DropdownMenuSeparator />
                                                    <DropdownMenuItem className={`${styles.menuItem} ${styles.menuDanger}`} onSelect={() => onCloseRfq(rfq)}>
                                                        <IconClose size={16} />
                                                        Close RFQ
                                                    </DropdownMenuItem>
                                                </>
                                            ) : null}
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </span>
                            </td>
                        </tr>
                    );
                })}
            </tbody>
        </table>
    </div>
);

export default RfqTable;