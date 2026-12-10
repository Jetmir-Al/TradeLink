import { useRef, useState } from 'react';
import { Plus as IconPlus, Search as IconSearch } from 'lucide-react';
import Button from '../../../components/ui/Button/Button';
import { useToast } from '../../../components/ui/Toast/toastContext';
import { SEED_RFQS, rfqTargetTotal, rfqUnits } from '../../../data/rfq';
import type { Rfq } from '../../../data/rfq';
import { formatCurrency } from '../../../utils/format';
import RfqTable from '../components/RfqTable';
import CreateRfqDialog from '../components/CreateRfqDialog';
import type { CreateRfqDraft } from '../components/CreateRfqDialog';
import RfqDetailDialog from '../components/RfqDetailDialog';
import CounterOfferDialog from '../components/CounterOfferDialog';
import type { CounterOfferDraft } from '../components/CounterOfferDialog';
import { compareRfqs, matchesTab, RFQ_TABS, SORT_LABELS } from '../utils/rfqView';
import type { RfqSortKey, RfqTab, SortDirection } from '../utils/rfqView';
import styles from './styles/RfqPage.module.css';

const RfqPage = () => {
    const { notify } = useToast();
    const [rfqs, setRfqs] = useState<Rfq[]>(() => SEED_RFQS.map((rfq) => ({ ...rfq })));
    const [tab, setTab] = useState<RfqTab>('all');
    const [query, setQuery] = useState('');
    const [sortKey, setSortKey] = useState<RfqSortKey>('id');
    const [sortDirection, setSortDirection] = useState<SortDirection>('descending');
    const [reviewId, setReviewId] = useState<string | null>(null);
    const [counterId, setCounterId] = useState<string | null>(null);
    const [createOpen, setCreateOpen] = useState(false);
    const [announcement, setAnnouncement] = useState('');
    const nextRfqNum = useRef(1049);
    const nextPoNum = useRef(149);

    const normalizedQuery = query.trim().toLowerCase();
    const base = rfqs.filter((rfq) => {
        if (!normalizedQuery) return true;
        return (
            rfq.id.toLowerCase().includes(normalizedQuery) ||
            rfq.subject.toLowerCase().includes(normalizedQuery) ||
            rfq.supplier.toLowerCase().includes(normalizedQuery) ||
            (rfq.poRef ?? '').toLowerCase().includes(normalizedQuery)
        );
    });

    const tabCounts = RFQ_TABS.map((entry) => ({
        ...entry,
        count: base.filter((rfq) => matchesTab(rfq, entry.value)).length
    }));

    const rows = base
        .filter((rfq) => matchesTab(rfq, tab))
        .sort((a, b) => compareRfqs(a, b, sortKey) * (sortDirection === 'ascending' ? 1 : -1));

    const reviewRfq = rfqs.find((rfq) => rfq.id === reviewId) ?? null;
    const counterRfq = rfqs.find((rfq) => rfq.id === counterId) ?? null;
    const hasFilters = normalizedQuery !== '' || tab !== 'all';

    const replaceRfq = (id: string, next: Rfq) => {
        setRfqs((current) => current.map((entry) => (entry.id === id ? next : entry)));
    };

    const handleSort = (key: RfqSortKey) => {
        const direction: SortDirection =
            sortKey === key && sortDirection === 'ascending' ? 'descending' : 'ascending';
        setSortKey(key);
        setSortDirection(direction);
        setAnnouncement(`Sorted by ${SORT_LABELS[key]}, ${direction}, ${rows.length} RFQs`);
    };

    const handleCreate = (draft: CreateRfqDraft) => {
        const id = `RFQ-2026-${nextRfqNum.current}`;
        nextRfqNum.current += 1;
        const created: Rfq = {
            id,
            subject: draft.subject,
            supplier: draft.supplier,
            submittedOn: '2026-11-24',
            desiredDelivery: draft.desiredDelivery,
            validUntil: draft.validUntil,
            terms: draft.terms,
            status: 'awaiting',
            lines: draft.lines.map((line) => ({ ...line })),
            notes: draft.notes
        };
        setRfqs((current) => [created, ...current]);
        setCreateOpen(false);
        setAnnouncement(`${id} submitted to ${draft.supplier}`);
        notify({
            title: `${id} sent to ${draft.supplier}`,
            description: `${draft.lines.length} lines · ${rfqUnits(created)} units · target ${formatCurrency(rfqTargetTotal(created))}.`,
            tone: 'success'
        });
    };

    const handleConvert = (rfq: Rfq) => {
        const previous = rfq;
        const poRef = `PO-2026-${String(nextPoNum.current).padStart(4, '0')}`;
        nextPoNum.current += 1;
        replaceRfq(rfq.id, { ...rfq, status: 'converted', poRef, convertedOn: '2026-11-24' });
        setAnnouncement(`${rfq.id} accepted and converted to ${poRef}`);
        notify({
            title: `${rfq.id} converted to ${poRef}`,
            description: `${rfq.supplier} quote accepted — purchase order drafted at quoted pricing.`,
            tone: 'success',
            action: {
                label: 'Undo',
                onAction: () => {
                    nextPoNum.current -= 1;
                    replaceRfq(rfq.id, previous);
                }
            }
        });
    };

    const handleCounter = (rfq: Rfq, draft: CounterOfferDraft) => {
        const previous = rfq;
        const priceBySku = new Map(draft.prices.map((entry) => [entry.sku, entry.targetPrice]));
        const next: Rfq = {
            ...rfq,
            status: 'awaiting',
            counterCount: (rfq.counterCount ?? 0) + 1,
            lines: rfq.lines.map((line) => {
                const targetPrice = priceBySku.get(line.sku) ?? line.targetPrice;
                return { sku: line.sku, description: line.description, qty: line.qty, targetPrice };
            }),
            notes: draft.note ? `${rfq.notes}\nCounter-offer: ${draft.note}`.trim() : rfq.notes
        };
        replaceRfq(rfq.id, next);
        setCounterId(null);
        setAnnouncement(`Counter-offer sent for ${rfq.id}, now awaiting supplier`);
        notify({
            title: `Counter-offer sent · ${rfq.id}`,
            description: `Revised target ${formatCurrency(rfqTargetTotal(next))} back to ${rfq.supplier}.`,
            tone: 'info',
            action: {
                label: 'Undo',
                onAction: () => replaceRfq(rfq.id, previous)
            }
        });
    };

    const handleCloseRfq = (rfq: Rfq) => {
        const previous = rfq;
        replaceRfq(rfq.id, { ...rfq, status: 'closed' });
        if (reviewId === rfq.id) setReviewId(null);
        if (counterId === rfq.id) setCounterId(null);
        setAnnouncement(`${rfq.id} closed`);
        notify({
            title: `${rfq.id} closed`,
            description: `${rfq.supplier} notified that negotiation is withdrawn.`,
            tone: 'warning',
            action: {
                label: 'Undo',
                onAction: () => replaceRfq(rfq.id, previous)
            }
        });
    };

    const clearFilters = () => {
        setQuery('');
        setTab('all');
        setAnnouncement(`Filters cleared, ${rfqs.length} RFQs shown`);
    };

    return (
        <section className={styles.page} aria-labelledby="rfq-title">
            <header className={styles.header}>
                <div className={styles.heading}>
                    <p className={styles.eyebrow}>Sourcing</p>
                    <h1 id="rfq-title" className={styles.title}>
                        Requests for Quote (RFQ)
                    </h1>
                    <p className={styles.subtitle}>
                        Negotiate custom bulk pricing and contract terms with verified suppliers
                    </p>
                </div>
                <Button onClick={() => setCreateOpen(true)}>
                    <IconPlus size={16} />
                    Create New RFQ
                </Button>
            </header>

            <div className={styles.tabs} role="group" aria-label="Filter RFQs by status">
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
                <div className={styles.toolbar} role="group" aria-label="Search RFQs">
                    <div className={styles.searchWrap}>
                        <IconSearch size={16} className={styles.searchIcon} />
                        <input
                            type="search"
                            className={styles.searchInput}
                            placeholder="Search RFQ #, Subject, or Supplier..."
                            aria-label="Search RFQs"
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                        />
                    </div>
                    <span className={styles.count}>
                        <span className="font-mono">{rows.length}</span> of{' '}
                        <span className="font-mono">{rfqs.length}</span> RFQs
                    </span>
                </div>
            </div>

            {rows.length === 0 ? (
                <div className={styles.empty} role="status">
                    <p className={styles.emptyTitle}>No RFQs match your filters.</p>
                    <p className={styles.emptyText}>
                        Try a different RFQ number, subject, or supplier — or widen the status filter.
                    </p>
                    <Button variant="secondary" onClick={clearFilters}>
                        Clear filters
                    </Button>
                </div>
            ) : (
                <RfqTable
                    rfqs={rows}
                    sortKey={sortKey}
                    sortDirection={sortDirection}
                    onSort={handleSort}
                    onReview={(rfq) => setReviewId(rfq.id)}
                    onConvert={handleConvert}
                    onCounter={(rfq) => setCounterId(rfq.id)}
                    onCloseRfq={handleCloseRfq}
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

            <CreateRfqDialog open={createOpen} onClose={() => setCreateOpen(false)} onCreate={handleCreate} />

            <RfqDetailDialog
                rfq={reviewRfq}
                onClose={() => setReviewId(null)}
                onConvert={handleConvert}
                onCounter={(rfq) => setCounterId(rfq.id)}
            />

            <CounterOfferDialog
                rfq={counterRfq}
                onClose={() => setCounterId(null)}
                onSubmit={handleCounter}
            />
        </section>
    );
};

export default RfqPage;