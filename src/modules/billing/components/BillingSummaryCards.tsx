import type { CSSProperties } from 'react';
import { AlertTriangle as IconAlert, CreditCard as IconCreditCard, FileText as IconFile } from 'lucide-react';
import { PENDING_PO_COMMITMENTS } from '../../../data/invoices';
import type { BillingSummary } from '../../../data/invoices';
import { formatCurrency } from '../../../utils/format';
import styles from './styles/BillingSummaryCards.module.css';

type BillingSummaryCardsProps = {
    summary: BillingSummary;
    creditLimit: number;
};

const BillingSummaryCards = ({ summary, creditLimit }: BillingSummaryCardsProps) => {
    const available = Math.max(0, creditLimit - summary.creditUsed);
    const percent = (value: number) => `${Math.min(100, (value / creditLimit) * 100)}%`;

    const segments = {
        '--seg-open': percent(summary.openTotal),
        '--seg-overdue': percent(summary.overdueTotal),
        '--seg-commitments': percent(PENDING_PO_COMMITMENTS)
    } as CSSProperties;

    return (
        <div className={styles.cards}>
            <article className={styles.card} aria-label="Corporate B2B credit line">
                <header className={styles.cardHeader}>
                    <span className={styles.cardIcon}>
                        <IconCreditCard size={18} />
                    </span>
                    <h2 className={styles.cardTitle}>Corporate B2B Credit Line</h2>
                </header>
                <p className={`${styles.bigValue} font-mono`}>{formatCurrency(available)}</p>
                <p className={styles.caption}>
                    remaining of <span className="font-mono">{formatCurrency(creditLimit)}</span> limit
                </p>
                <div
                    className={styles.segmentBar}
                    style={segments}
                    role="img"
                    aria-label={`Credit used ${formatCurrency(summary.creditUsed)} of ${formatCurrency(creditLimit)}: ${formatCurrency(summary.openTotal)} open invoices, ${formatCurrency(summary.overdueTotal)} overdue, ${formatCurrency(PENDING_PO_COMMITMENTS)} approved POs awaiting invoice`}
                >
                    <span className={styles.segOpen} />
                    <span className={styles.segOverdue} />
                    <span className={styles.segCommitments} />
                </div>
                <ul className={styles.legend}>
                    <li>
                        <span className={`${styles.dot} ${styles.dotOpen}`} aria-hidden="true" />
                        Open invoices
                        <span className={`${styles.legendValue} font-mono`}>{formatCurrency(summary.openTotal)}</span>
                    </li>
                    <li>
                        <span className={`${styles.dot} ${styles.dotOverdue}`} aria-hidden="true" />
                        Overdue
                        <span className={`${styles.legendValue} font-mono`}>{formatCurrency(summary.overdueTotal)}</span>
                    </li>
                    <li>
                        <span className={`${styles.dot} ${styles.dotCommitments}`} aria-hidden="true" />
                        POs awaiting invoice
                        <span className={`${styles.legendValue} font-mono`}>{formatCurrency(PENDING_PO_COMMITMENTS)}</span>
                    </li>
                </ul>
            </article>

            <article className={styles.card} aria-label="Open balance current">
                <header className={styles.cardHeader}>
                    <span className={styles.cardIcon}>
                        <IconFile size={18} />
                    </span>
                    <h2 className={styles.cardTitle}>Open Balance · Current</h2>
                </header>
                <p className={`${styles.bigValue} font-mono`}>{formatCurrency(summary.openTotal)}</p>
                <p className={styles.caption}>
                    across <span className="font-mono">{summary.openCount}</span> open invoice
                    {summary.openCount === 1 ? '' : 's'} within terms
                </p>
                <p className={styles.footNote}>
                    Paid to date <span className="font-mono">{formatCurrency(summary.paidTotal)}</span> · drafts{' '}
                    <span className="font-mono">{formatCurrency(summary.draftTotal)}</span>
                </p>
            </article>

            <article
                className={styles.card}
                data-overdue={summary.overdueTotal > 0 || undefined}
                aria-label="Overdue balance"
            >
                <header className={styles.cardHeader}>
                    <span className={`${styles.cardIcon} ${styles.dangerIcon}`}>
                        <IconAlert size={18} />
                    </span>
                    <h2 className={styles.cardTitle}>Overdue Balance</h2>
                </header>
                <p className={`${styles.bigValue} ${styles.overdueValue} font-mono`}>
                    {formatCurrency(summary.overdueTotal)}
                </p>
                <p className={styles.caption}>
                    {summary.overdueTotal > 0 ? (
                        <>
                            <span className="font-mono">{summary.overdueCount}</span> invoice
                            {summary.overdueCount === 1 ? '' : 's'} past due — settle to restore full credit
                        </>
                    ) : (
                        'Nothing past due. All invoices are within terms.'
                    )}
                </p>
                <p className={styles.footNote}>
                    Credit in use <span className="font-mono">{formatCurrency(summary.creditUsed)}</span> of{' '}
                    <span className="font-mono">{formatCurrency(creditLimit)}</span>
                </p>
            </article>
        </div>
    );
};

export default BillingSummaryCards;