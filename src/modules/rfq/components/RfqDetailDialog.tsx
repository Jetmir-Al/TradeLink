import { Link } from 'react-router';
import { ArrowLeftRight as IconCounter, BadgeCheck as IconAccept, StickyNote as IconNotes, Truck as IconFreight } from 'lucide-react';
import Button from '../../../components/ui/Button/Button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../../../components/ui/Dialog/Dialog';
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge';
import {
    RFQ_STATUS_LABELS,
    lineCatalogPrice,
    lineSavingsPct,
    rfqListTotal,
    rfqQuotedTotal,
    rfqTargetTotal,
    rfqUnits
} from '../../../data/rfq';
import type { Rfq } from '../../../data/rfq';
import { formatCurrency, formatDate, formatInteger } from '../../../utils/format';
import { expiryCaption, STATUS_TONES } from '../utils/rfqView';
import styles from './styles/RfqDetailDialog.module.css';

type RfqDetailDialogProps = {
    rfq: Rfq | null;
    onClose: () => void;
    onConvert: (rfq: Rfq) => void;
    onCounter: (rfq: Rfq) => void;
};

const savingsLabel = (pct: number | null): string => (pct === null ? '—' : `${pct.toFixed(1)}%`);

const RfqSheet = ({ rfq, onClose, onConvert, onCounter }: Omit<RfqDetailDialogProps, 'rfq'> & { rfq: Rfq }) => {
    const quotedTotal = rfqQuotedTotal(rfq);
    const targetTotal = rfqTargetTotal(rfq);
    const listTotal = rfqListTotal(rfq);
    const totalSavingsPct = quotedTotal !== null && listTotal > 0 ? ((listTotal - quotedTotal) / listTotal) * 100 : null;
    const overTarget = quotedTotal !== null ? quotedTotal - targetTotal : null;
    const expiry = expiryCaption(rfq);

    return (
        <DialogContent className={styles.sheet}>
            <header className={styles.head}>
                <div>
                    <DialogTitle className={styles.title}>
                        <span className="order-number">{rfq.id}</span>
                    </DialogTitle>
                    <DialogDescription>{rfq.subject}</DialogDescription>
                </div>
                <StatusBadge tone={STATUS_TONES[rfq.status]}>{RFQ_STATUS_LABELS[rfq.status]}</StatusBadge>
            </header>

            <dl className={styles.metaGrid}>
                <div className={styles.metaItem}>
                    <dt>Supplier</dt>
                    <dd>{rfq.supplier}</dd>
                </div>
                <div className={styles.metaItem}>
                    <dt>Submitted</dt>
                    <dd className={styles.mono}>{formatDate(rfq.submittedOn)}</dd>
                </div>
                <div className={styles.metaItem}>
                    <dt>Desired Delivery</dt>
                    <dd className={styles.mono}>{formatDate(rfq.desiredDelivery)}</dd>
                </div>
                <div className={styles.metaItem}>
                    <dt>Payment Terms</dt>
                    <dd>{rfq.terms}</dd>
                </div>
                <div className={styles.metaItem}>
                    <dt>Quote Valid Until</dt>
                    <dd>
                        <span className={styles.mono}>{formatDate(rfq.validUntil)}</span>
                        <span className={expiry.urgent ? styles.metaUrgent : styles.metaSub}>{expiry.text}</span>
                    </dd>
                </div>
                <div className={styles.metaItem}>
                    <dt>Volume</dt>
                    <dd>
                        <span className={styles.mono}>{rfq.lines.length}</span> SKUs ·{' '}
                        <span className={styles.mono}>{formatInteger(rfqUnits(rfq))}</span> units
                        {rfq.counterCount ? (
                            <span className={styles.metaSub}>
                                Counter-offer #{rfq.counterCount} sent · awaiting revised quote
                            </span>
                        ) : null}
                    </dd>
                </div>
            </dl>

            <section aria-labelledby="rfq-comparison-title">
                <h3 id="rfq-comparison-title" className={styles.sectionTitle}>
                    Per-Line Price Comparison
                </h3>
                <div className={styles.comparisonScroll}>
                    <table className={styles.comparison}>
                        <thead>
                            <tr>
                                <th scope="col">SKU</th>
                                <th scope="col" className={styles.numCol}>Qty</th>
                                <th scope="col" className={styles.numCol}>Catalog List Price</th>
                                <th scope="col" className={styles.numCol}>Your Target Price</th>
                                <th scope="col" className={styles.numCol}>Supplier Quoted Price</th>
                                <th scope="col" className={styles.numCol}>Savings %</th>
                            </tr>
                        </thead>
                        <tbody>
                            {rfq.lines.map((line) => {
                                const catalog = lineCatalogPrice(line);
                                const savings = lineSavingsPct(line);
                                return (
                                    <tr key={line.sku}>
                                        <td>
                                            <span className="sku-code">{line.sku}</span>
                                            <span className={styles.lineName}>{line.description}</span>
                                        </td>
                                        <td className={styles.numCol}>{formatInteger(line.qty)}</td>
                                        <td className={styles.numCol}>{catalog !== null ? formatCurrency(catalog) : '—'}</td>
                                        <td className={styles.numCol}>
                                            <span className="price-tag">{formatCurrency(line.targetPrice)}</span>
                                        </td>
                                        <td className={styles.numCol}>
                                            {line.quotedPrice !== undefined ? (
                                                <span className={`${styles.quotedPrice} price-tag`}>{formatCurrency(line.quotedPrice)}</span>
                                            ) : (
                                                <span className={styles.pendingQuote}>Awaiting</span>
                                            )}
                                        </td>
                                        <td
                                            className={`${styles.numCol} ${
                                                savings === null
                                                    ? styles.zeroCell
                                                    : savings >= 0
                                                      ? styles.savingsCell
                                                      : styles.lossCell
                                            }`}
                                        >
                                            {savingsLabel(savings)}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                        <tfoot>
                            <tr>
                                <td>Totals</td>
                                <td className={styles.numCol}>{formatInteger(rfqUnits(rfq))}</td>
                                <td className={styles.numCol}>{formatCurrency(listTotal)}</td>
                                <td className={styles.numCol}>{formatCurrency(targetTotal)}</td>
                                <td className={styles.numCol}>{quotedTotal !== null ? formatCurrency(quotedTotal) : '—'}</td>
                                <td className={`${styles.numCol} ${totalSavingsPct !== null && totalSavingsPct >= 0 ? styles.savingsCell : styles.zeroCell}`}>
                                    {savingsLabel(totalSavingsPct)}
                                </td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
                {overTarget !== null ? (
                    <p className={overTarget > 0 ? styles.deltaOver : styles.deltaUnder}>
                        {overTarget > 0
                            ? `Counter-quote lands ${formatCurrency(overTarget)} above your target — savings vs. catalog still ${savingsLabel(totalSavingsPct)}.`
                            : `Counter-quote meets or beats your target by ${formatCurrency(Math.abs(overTarget))}.`}
                    </p>
                ) : null}
            </section>

            {rfq.status === 'converted' && rfq.poRef ? (
                <section className={styles.convertedPanel} aria-label="Conversion result">
                    <p className={styles.convertedLine}>
                        <IconAccept size={18} />
                        Accepted &amp; converted
                        {rfq.convertedOn ? <> on <span className={styles.mono}>{formatDate(rfq.convertedOn)}</span></> : null}
                    </p>
                    <p className={styles.poBadgeRow}>
                        <span className={styles.poBadge}>
                            Converted → <span className="order-number">{rfq.poRef}</span>
                        </span>
                        <Button asChild variant="secondary" size="sm">
                            <Link to="/purchase-orders">View Purchase Orders</Link>
                        </Button>
                    </p>
                </section>
            ) : null}

            {rfq.status === 'expired' ? (
                <p className={styles.expiredPanel}>
                    Quote validity lapsed on {formatDate(rfq.validUntil)}. Close this RFQ or submit a fresh request for current pricing.
                </p>
            ) : null}

            {rfq.status === 'awaiting' ? (
                <p className={styles.awaitingPanel}>
                    {rfq.supplier} has not returned a counter-quote yet. You will be notified when pricing arrives — the
                    request expires {formatDate(rfq.validUntil)}.
                </p>
            ) : null}

            {rfq.status === 'closed' ? (
                <p className={styles.closedPanel}>This RFQ was closed by your team. No further supplier action is expected.</p>
            ) : null}

            {rfq.supplierNotes || rfq.freightTerms ? (
                <section className={styles.notesPanel} aria-labelledby="rfq-supplier-notes">
                    <h3 id="rfq-supplier-notes" className={styles.sectionTitle}>
                        Supplier Notes &amp; Freight Terms
                    </h3>
                    {rfq.supplierNotes ? (
                        <p className={styles.noteLine}>
                            <IconNotes size={15} />
                            {rfq.supplierNotes}
                        </p>
                    ) : null}
                    {rfq.freightTerms ? (
                        <p className={styles.noteLine}>
                            <IconFreight size={15} />
                            {rfq.freightTerms}
                        </p>
                    ) : null}
                </section>
            ) : null}

            {rfq.notes ? (
                <section className={styles.buyerNotes} aria-labelledby="rfq-buyer-notes">
                    <h3 id="rfq-buyer-notes" className={styles.sectionTitle}>
                        Your Request Notes
                    </h3>
                    <p className={styles.noteLine}>
                        <IconNotes size={15} />
                        {rfq.notes}
                    </p>
                </section>
            ) : null}

            <footer className={styles.actions}>
                {rfq.status === 'quoted' ? (
                    <>
                        <Button variant="secondary" onClick={() => onCounter(rfq)}>
                            <IconCounter size={16} />
                            Counter-Offer
                        </Button>
                        <Button onClick={() => onConvert(rfq)}>
                            <IconAccept size={16} />
                            Accept &amp; Convert to Purchase Order
                        </Button>
                    </>
                ) : null}
                <Button variant="ghost" onClick={onClose}>
                    Close
                </Button>
            </footer>
        </DialogContent>
    );
};

const RfqDetailDialog = ({ rfq, onClose, onConvert, onCounter }: RfqDetailDialogProps) => (
    <Dialog open={rfq !== null} onOpenChange={(next) => { if (!next) onClose(); }}>
        {rfq ? (
            <RfqSheet key={`${rfq.id}-${rfq.status}-${rfq.counterCount ?? 0}`} rfq={rfq} onClose={onClose} onConvert={onConvert} onCounter={onCounter} />
        ) : null}
    </Dialog>
);

export default RfqDetailDialog;