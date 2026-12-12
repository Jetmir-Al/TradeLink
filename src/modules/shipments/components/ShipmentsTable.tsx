import { Check as IconCheck, ChevronDown as IconSortActive, ChevronsUpDown as IconSort, ClipboardList as IconManifest, Copy as IconCopy, Download as IconDownload, MoreHorizontal as IconDots, PackageCheck as IconReceive } from 'lucide-react';
import Button from '../../../components/ui/Button/Button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from '../../../components/ui/Dropdown/Dropdown';
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge';
import type { BadgeTone } from '../../../components/ui/StatusBadge/StatusBadge';
import { Tooltip, TooltipContent, TooltipTrigger } from '../../../components/ui/Tooltip/Tooltip';
import { SHIPMENT_STATUS_LABELS, isPartialShipment, shipmentOrdered, shipmentShipped } from '../../../data/shipments';
import type { Shipment, ShipmentStatus } from '../../../data/shipments';
import { formatDate, formatInteger } from '../../../utils/format';
import { SORT_LABELS, etaCaption } from '../utils/shipmentsView';
import type { ShipmentsSortKey, SortDirection } from '../utils/shipmentsView';
import styles from './styles/ShipmentsTable.module.css';

const STATUS_TONES: Record<ShipmentStatus, BadgeTone> = {
    'in-transit': 'info',
    'out-for-delivery': 'warning',
    'awaiting-receiving': 'neutral',
    delivered: 'success'
};

type ShipmentsTableProps = {
    shipments: Shipment[];
    sortKey: ShipmentsSortKey;
    sortDirection: SortDirection;
    copiedId: string | null;
    onSort: (key: ShipmentsSortKey) => void;
    onInspect: (shipment: Shipment) => void;
    onConfirmReceipt: (shipment: Shipment) => void;
    onCopyTracking: (shipment: Shipment) => void;
    onDownloadSlip: (shipment: Shipment) => void;
};

const SortHeader = ({
    label,
    columnKey,
    sortKey,
    sortDirection,
    onSort
}: {
    label: string;
    columnKey: ShipmentsSortKey;
    sortKey: ShipmentsSortKey;
    sortDirection: SortDirection;
    onSort: (key: ShipmentsSortKey) => void;
}) => (
    <th
        scope="col"
        aria-sort={sortKey === columnKey ? sortDirection : undefined}
        className={columnKey === 'units' ? styles.numCol : undefined}
    >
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

const ShipmentsTable = ({
    shipments,
    sortKey,
    sortDirection,
    copiedId,
    onSort,
    onInspect,
    onConfirmReceipt,
    onCopyTracking,
    onDownloadSlip
}: ShipmentsTableProps) => (
    <div className={styles.tableScroll} tabIndex={0} role="region" aria-label="Shipments table">
        <table className={styles.table}>
            <thead>
                <tr>
                    <SortHeader label="Shipment #" columnKey="id" sortKey={sortKey} sortDirection={sortDirection} onSort={onSort} />
                    <th scope="col">Linked PO #</th>
                    <th scope="col">Carrier &amp; Tracking</th>
                    <th scope="col">Fulfillment</th>
                    <SortHeader label="Handling Units" columnKey="units" sortKey={sortKey} sortDirection={sortDirection} onSort={onSort} />
                    <SortHeader label="ETA / Delivered" columnKey="eta" sortKey={sortKey} sortDirection={sortDirection} onSort={onSort} />
                    <th scope="col">Status</th>
                    <th scope="col">
                        <span className={styles.srOnly}>Actions</span>
                    </th>
                </tr>
            </thead>
            <tbody>
                {shipments.map((shipment) => {
                    const partial = isPartialShipment(shipment);
                    const shipped = shipmentShipped(shipment);
                    const ordered = shipmentOrdered(shipment);
                    return (
                        <tr key={shipment.id}>
                            <th scope="row" className={styles.rowHead}>
                                <button type="button" className={`${styles.shipmentButton} order-number`} onClick={() => onInspect(shipment)}>
                                    {shipment.id}
                                </button>
                                <span className={styles.subtext}>{shipment.service}</span>
                            </th>
                            <td>
                                <span className="order-number">{shipment.poId}</span>
                                <span className={styles.subtext}>{shipment.supplier}</span>
                            </td>
                            <td>
                                <span className={styles.carrierName}>{shipment.carrier}</span>
                                <span className={styles.trackingRow}>
                                    <span className={styles.trackingNumber}>{shipment.tracking}</span>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <button
                                                type="button"
                                                className={styles.copyButton}
                                                aria-label={`Copy tracking number ${shipment.tracking}`}
                                                onClick={() => onCopyTracking(shipment)}
                                            >
                                                {copiedId === shipment.id ? <IconCheck size={14} /> : <IconCopy size={14} />}
                                            </button>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            {copiedId === shipment.id ? 'Copied to clipboard' : 'Copy tracking number'}
                                        </TooltipContent>
                                    </Tooltip>
                                </span>
                            </td>
                            <td>
                                {partial ? (
                                    <StatusBadge tone="warning">
                                        Partial ({formatInteger(shipped)}/{formatInteger(ordered)} units)
                                    </StatusBadge>
                                ) : (
                                    <StatusBadge tone="success">Full Shipment</StatusBadge>
                                )}
                            </td>
                            <td className={styles.numCol}>
                                <span className={styles.unitsValue}>{shipment.pallets} Pallets</span>
                                <span className={styles.subtext}>{formatInteger(shipment.weightKg)} kg</span>
                            </td>
                            <td className={styles.dateCell}>
                                <span className={styles.dateValue}>
                                    {formatDate(shipment.deliveredOn ?? shipment.eta)}
                                </span>
                                <span className={styles.subtext}>{etaCaption(shipment)}</span>
                            </td>
                            <td>
                                <StatusBadge tone={STATUS_TONES[shipment.status]}>
                                    {SHIPMENT_STATUS_LABELS[shipment.status]}
                                </StatusBadge>
                            </td>
                            <td className={styles.actionsCell}>
                                <span className={styles.actionGroup}>
                                    {shipment.status === 'awaiting-receiving' ? (
                                        <Button size="sm" onClick={() => onConfirmReceipt(shipment)}>
                                            <IconReceive size={15} />
                                            Confirm Receipt
                                        </Button>
                                    ) : null}
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <button type="button" className={styles.menuTrigger} aria-label={`Actions for ${shipment.id}`}>
                                                <IconDots size={18} />
                                            </button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem className={styles.menuItem} onSelect={() => onInspect(shipment)}>
                                                <IconManifest size={16} />
                                                Inspect Manifest
                                            </DropdownMenuItem>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem className={styles.menuItem} onSelect={() => onDownloadSlip(shipment)}>
                                                <IconDownload size={16} />
                                                Download Packing Slip
                                            </DropdownMenuItem>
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

export default ShipmentsTable;