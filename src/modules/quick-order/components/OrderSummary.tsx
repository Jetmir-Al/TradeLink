import Button from '../../../components/ui/Button/Button';
import TextField from '../../../components/ui/TextField/TextField';
import SelectField from '../../../components/ui/SelectField/SelectField';
import { AlertTriangle as IconAlert, ArrowRight as IconArrowRight } from 'lucide-react';
import { formatCurrency, formatInteger } from '../../../utils/format';
import type { MatrixTotals } from '../utils/matrix';
import styles from './styles/OrderSummary.module.css';

const TERMS_OPTIONS = [
    { value: 'Net 30', label: 'Net 30' },
    { value: 'Net 60', label: 'Net 60' },
    { value: 'Wire Transfer', label: 'Wire Transfer' }
];

export type OrderSummaryProps = {
    totals: MatrixTotals;
    issues: string[];
    poRef: string;
    terms: string;
    onPoRefChange: (value: string) => void;
    onTermsChange: (value: string) => void;
    onSubmit: () => void;
};

const OrderSummary = ({ totals, issues, poRef, terms, onPoRefChange, onTermsChange, onSubmit }: OrderSummaryProps) => {
    const canSubmit = totals.totalSkus > 0 && issues.length === 0 && poRef.trim().length > 0;

    return (
        <div className={styles.sticky}>
            <article className={styles.card} aria-labelledby="order-summary-title">
                <h2 id="order-summary-title" className={styles.title}>
                    Order Summary
                </h2>

                <dl className={styles.rows}>
                    <div className={styles.row}>
                        <dt>Active SKUs</dt>
                        <dd className="font-mono">{totals.totalSkus}</dd>
                    </div>
                    <div className={styles.row}>
                        <dt>Total Units</dt>
                        <dd className="font-mono">{formatInteger(totals.totalUnits)}</dd>
                    </div>
                    <div className={styles.row}>
                        <dt>Subtotal</dt>
                        <dd className="price-tag">{formatCurrency(totals.subtotal)}</dd>
                    </div>
                    <div className={styles.row}>
                        <dt>Volume Discount</dt>
                        <dd className={`${styles.discount} price-tag`}>
                            {totals.discount > 0 ? `−${formatCurrency(totals.discount)}` : formatCurrency(0)}
                        </dd>
                    </div>
                    <div className={styles.row}>
                        <dt>Estimated Freight</dt>
                        <dd className="price-tag">
                            {totals.totalUnits === 0
                                ? '—'
                                : totals.freight === 0
                                    ? 'Waived'
                                    : formatCurrency(totals.freight)}
                        </dd>
                    </div>
                </dl>

                <p className={styles.grand}>
                    <span>Grand Total</span>
                    <span className={`${styles.grandValue} price-tag`}>{formatCurrency(totals.grandTotal)}</span>
                </p>
                <p className={styles.freightNote}>Freight waived on orders over {formatCurrency(10000)}.</p>

                <div className={styles.fields}>
                    <TextField
                        label="PO Reference"
                        mono
                        value={poRef}
                        onChange={(event) => onPoRefChange(event.target.value)}
                        placeholder="PO-2026-0150"
                        hint="Appears on the supplier confirmation."
                    />
                    <SelectField
                        label="Payment Terms"
                        options={TERMS_OPTIONS}
                        value={terms}
                        onChange={(event) => onTermsChange(event.target.value)}
                    />
                </div>

                {issues.length > 0 ? (
                    <div className={styles.issues} role="alert">
                        <IconAlert size={16} />
                        <div>
                            <p className={styles.issuesTitle}>
                                {issues.length} {issues.length === 1 ? 'line needs' : 'lines need'} attention
                            </p>
                            <p className={styles.issuesDetail}>{issues[0]}</p>
                        </div>
                    </div>
                ) : null}

                <Button variant="primary" fullWidth disabled={!canSubmit} onClick={onSubmit}>
                    Submit Purchase Order
                    <IconArrowRight size={18} />
                </Button>
            </article>
        </div>
    );
};

export default OrderSummary;