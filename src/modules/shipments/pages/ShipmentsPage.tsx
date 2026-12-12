import { useRef, useState } from 'react';
import { CalendarClock as IconArriving, PackageX as IconBackorder, Search as IconSearch, Truck as IconFreight } from 'lucide-react';
import Button from '../../../components/ui/Button/Button';
import { useToast } from '../../../components/ui/Toast/toastContext';
import {
    SEED_SHIPMENTS,
    isActiveFreight,
    isArrivingWithin48h,
    isPartialShipment
} from '../../../data/shipments';
import type { Shipment } from '../../../data/shipments';
import { formatDate } from '../../../utils/format';
import ShipmentsTable from '../components/ShipmentsTable';
import ShipmentDetailDialog from '../components/ShipmentDetailDialog';
import type { ReceivingDraft } from '../components/ShipmentDetailDialog';
import { downloadPackingSlip } from '../utils/packingSlip';
import { compareShipments, matchesTab, SORT_LABELS, STATUS_TABS } from '../utils/shipmentsView';
import type { ShipmentsSortKey, SortDirection, StatusTab } from '../utils/shipmentsView';
import styles from './styles/ShipmentsPage.module.css';

const ShipmentsPage = () => {
    const { notify } = useToast();
    const [shipments, setShipments] = useState<Shipment[]>(() => SEED_SHIPMENTS.map((shipment) => ({ ...shipment })));
    const [tab, setTab] = useState<StatusTab>('all');
    const [query, setQuery] = useState('');
    const [sortKey, setSortKey] = useState<ShipmentsSortKey>('id');
    const [sortDirection, setSortDirection] = useState<SortDirection>('descending');
    const [inspectId, setInspectId] = useState<string | null>(null);
    const [copiedId, setCopiedId] = useState<string | null>(null);
    const [announcement, setAnnouncement] = useState('');
    const copyTimer = useRef<number | undefined>(undefined);

    const normalizedQuery = query.trim().toLowerCase();
    const base = shipments.filter((shipment) => {
        if (!normalizedQuery) return true;
        return (
            shipment.id.toLowerCase().includes(normalizedQuery) ||
            shipment.poId.toLowerCase().includes(normalizedQuery) ||
            shipment.tracking.toLowerCase().includes(normalizedQuery) ||
            shipment.carrier.toLowerCase().includes(normalizedQuery) ||
            shipment.supplier.toLowerCase().includes(normalizedQuery)
        );
    });

    const tabCounts = STATUS_TABS.map((entry) => ({
        ...entry,
        count: base.filter((shipment) => matchesTab(shipment, entry.value)).length
    }));

    const rows = base
        .filter((shipment) => matchesTab(shipment, tab))
        .sort((a, b) => compareShipments(a, b, sortKey) * (sortDirection === 'ascending' ? 1 : -1));

    const activeFreight = shipments.filter(isActiveFreight).length;
    const arrivingSoon = shipments.filter((shipment) => isArrivingWithin48h(shipment)).length;
    const partialOrders = new Set(shipments.filter(isPartialShipment).map((shipment) => shipment.poId)).size;

    const inspectShipment = shipments.find((shipment) => shipment.id === inspectId) ?? null;
    const hasFilters = normalizedQuery !== '' || tab !== 'all';

    const handleSort = (key: ShipmentsSortKey) => {
        const direction: SortDirection =
            sortKey === key && sortDirection === 'ascending' ? 'descending' : 'ascending';
        setSortKey(key);
        setSortDirection(direction);
        setAnnouncement(`Sorted by ${SORT_LABELS[key]}, ${direction}, ${rows.length} shipments`);
    };

    const handleCopyTracking = (shipment: Shipment) => {
        navigator.clipboard
            .writeText(shipment.tracking)
            .then(() => {
                setCopiedId(shipment.id);
                window.clearTimeout(copyTimer.current);
                copyTimer.current = window.setTimeout(() => setCopiedId(null), 2000);
                notify({
                    title: 'Tracking number copied',
                    description: `${shipment.carrier} · ${shipment.tracking}`,
                    tone: 'info'
                });
            })
            .catch(() => {
                notify({
                    title: 'Copy failed',
                    description: `Select and copy manually: ${shipment.tracking}`,
                    tone: 'warning'
                });
            });
    };

    const handleDownloadSlip = (shipment: Shipment) => {
        downloadPackingSlip(shipment);
        notify({
            title: 'Packing slip downloaded',
            description: `${shipment.id} manifest exported as PDF.`,
            tone: 'info'
        });
    };

    const handleReceive = (shipment: Shipment, draft: ReceivingDraft) => {
        const previous = shipment;
        const receivedAt = '2026-11-24T09:30';
        setShipments((current) =>
            current.map((entry) =>
                entry.id === shipment.id
                    ? {
                          ...entry,
                          status: 'delivered',
                          deliveredOn: '2026-11-24',
                          receiver: draft.receiver,
                          condition: draft.condition,
                          milestones: entry.milestones.map((milestone) =>
                              milestone.step === 'delivered'
                                  ? {
                                        ...milestone,
                                        at: receivedAt,
                                        location: `${entry.destination.split(',')[0]} · Signed by ${draft.receiver}`
                                    }
                                  : milestone
                          )
                      }
                    : entry
            )
        );
        setInspectId(null);
        setAnnouncement(`${shipment.id} received by ${draft.receiver}, now delivered`);
        notify({
            title: `${shipment.id} goods received`,
            description: `Signed by ${draft.receiver} · ${shipment.poId} released for invoice matching.`,
            tone: 'success',
            action: {
                label: 'Undo',
                onAction: () =>
                    setShipments((current) => current.map((entry) => (entry.id === shipment.id ? previous : entry)))
            }
        });
    };

    const clearFilters = () => {
        setQuery('');
        setTab('all');
        setAnnouncement(`Filters cleared, ${shipments.length} shipments shown`);
    };

    return (
        <section className={styles.page} aria-labelledby="shipments-title">
            <header className={styles.header}>
                <div className={styles.heading}>
                    <p className={styles.eyebrow}>Logistics</p>
                    <h1 id="shipments-title" className={styles.title}>
                        Shipments &amp; Logistics
                    </h1>
                    <p className={styles.subtitle}>
                        Track inbound freight, split deliveries, and dock receiving across every carrier
                    </p>
                </div>
                <p className={styles.asOf}>
                    Freight board as of <span className="font-mono">{formatDate('2026-11-24')}</span> ·{' '}
                    <span className="font-mono">09:30</span> ET
                </p>
            </header>

            <div className={styles.kpis}>
                <article className={styles.kpi} data-tone="info">
                    <span className={styles.kpiIcon}>
                        <IconFreight size={20} />
                    </span>
                    <div>
                        <p className={styles.kpiValue}>{activeFreight}</p>
                        <p className={styles.kpiLabel}>In Transit Freight</p>
                        <p className={styles.kpiSub}>Active shipments moving now</p>
                    </div>
                </article>
                <article className={styles.kpi} data-tone="warning">
                    <span className={styles.kpiIcon}>
                        <IconArriving size={20} />
                    </span>
                    <div>
                        <p className={styles.kpiValue}>{arrivingSoon}</p>
                        <p className={styles.kpiLabel}>Arriving Today / Next 48h</p>
                        <p className={styles.kpiSub}>Deliveries scheduled at your docks</p>
                    </div>
                </article>
                <article className={styles.kpi} data-tone="danger">
                    <span className={styles.kpiIcon}>
                        <IconBackorder size={20} />
                    </span>
                    <div>
                        <p className={styles.kpiValue}>{partialOrders}</p>
                        <p className={styles.kpiLabel}>Partial / Backordered POs</p>
                        <p className={styles.kpiSub}>Orders awaiting split balance</p>
                    </div>
                </article>
            </div>

            <div className={styles.tabs} role="group" aria-label="Filter shipments by status">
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
                <div className={styles.toolbar} role="group" aria-label="Search shipments">
                    <div className={styles.searchWrap}>
                        <IconSearch size={16} className={styles.searchIcon} />
                        <input
                            type="search"
                            className={styles.searchInput}
                            placeholder="Search Tracking #, Shipment #, or PO #..."
                            aria-label="Search shipments"
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                        />
                    </div>
                    <span className={styles.count}>
                        <span className="font-mono">{rows.length}</span> of{' '}
                        <span className="font-mono">{shipments.length}</span> shipments
                    </span>
                </div>
            </div>

            {rows.length === 0 ? (
                <div className={styles.empty} role="status">
                    <p className={styles.emptyTitle}>No shipments match your filters.</p>
                    <p className={styles.emptyText}>
                        Try a different tracking, shipment, or PO number — or widen the status filter.
                    </p>
                    <Button variant="secondary" onClick={clearFilters}>
                        Clear filters
                    </Button>
                </div>
            ) : (
                <ShipmentsTable
                    shipments={rows}
                    sortKey={sortKey}
                    sortDirection={sortDirection}
                    copiedId={copiedId}
                    onSort={handleSort}
                    onInspect={(shipment) => setInspectId(shipment.id)}
                    onConfirmReceipt={(shipment) => setInspectId(shipment.id)}
                    onCopyTracking={handleCopyTracking}
                    onDownloadSlip={handleDownloadSlip}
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

            <ShipmentDetailDialog
                shipment={inspectShipment}
                onClose={() => setInspectId(null)}
                onReceive={handleReceive}
                onDownloadSlip={handleDownloadSlip}
            />
        </section>
    );
};

export default ShipmentsPage;