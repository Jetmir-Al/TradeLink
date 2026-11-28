import { Clock as IconClock, CreditCard as IconCreditCard, Package as IconBox, TrendingUp as IconTrendUp } from 'lucide-react';
import { COMPANY } from '../../../data/analytics';
import type { RangeKpis } from '../../../data/analytics';
import { formatCurrency, formatInteger } from '../../../utils/format';
import styles from './styles/KpiGrid.module.css';

export type KpiGridProps = {
    kpis: RangeKpis;
};

const KpiGrid = ({ kpis }: KpiGridProps) => {
    const creditPercent = Math.round((COMPANY.creditUsed / COMPANY.creditLimit) * 100);
    const creditAvailable = COMPANY.creditLimit - COMPANY.creditUsed;

    return (
        <div className={styles.grid}>
            <article className={styles.card}>
                <header className={styles.cardHead}>
                    <p className={styles.label}>Total Wholesale Spend</p>
                    <span className={styles.tile}>
                        <IconTrendUp size={18} />
                    </span>
                </header>
                <p className={[styles.value, 'price-tag'].join(' ')}>{formatCurrency(kpis.spend)}</p>
                <p className={styles.foot}>
                    <span className={styles.deltaGood}>+{kpis.spendDelta.toFixed(1)}%</span> vs last month
                </p>
            </article>

            <article className={styles.card}>
                <header className={styles.cardHead}>
                    <p className={styles.label}>Active Purchase Orders</p>
                    <span className={styles.tile}>
                        <IconBox size={18} />
                    </span>
                </header>
                <p className={styles.value}>
                    {formatInteger(kpis.openPos)} <span className={styles.valueUnit}>Open POs</span>
                </p>
                <p className={styles.foot}>
                    <span className={styles.splitWarning}>{kpis.pendingApproval} Pending Approval</span>
                    <span className={styles.splitDivider} aria-hidden="true">
                        ·
                    </span>
                    <span className={styles.splitInfo}>{kpis.inTransit} In Transit</span>
                </p>
            </article>

            <article className={styles.card}>
                <header className={styles.cardHead}>
                    <p className={styles.label}>Available B2B Credit Line</p>
                    <span className={styles.tile}>
                        <IconCreditCard size={18} />
                    </span>
                </header>
                <p className={[styles.value, 'price-tag'].join(' ')}>
                    {formatCurrency(COMPANY.creditUsed)}
                    <span className={styles.valueUnit}> / {formatCurrency(COMPANY.creditLimit)}</span>
                </p>
                <progress
                    className={styles.creditProgress}
                    max={COMPANY.creditLimit}
                    value={COMPANY.creditUsed}
                    aria-label="Credit line utilization"
                />
                <p className={styles.foot}>
                    {creditPercent}% utilized · {formatCurrency(creditAvailable)} available
                </p>
            </article>

            <article className={styles.card}>
                <header className={styles.cardHead}>
                    <p className={styles.label}>Avg Fulfillment Lead Time</p>
                    <span className={styles.tile}>
                        <IconClock size={18} />
                    </span>
                </header>
                <p className={styles.value}>
                    {kpis.leadTimeDays.toFixed(1)} <span className={styles.valueUnit}>Days</span>
                </p>
                <p className={styles.foot}>
                    <span className={styles.deltaGood}>{kpis.leadDeltaDays.toFixed(1)} days</span> improvement
                </p>
            </article>
        </div>
    );
};

export default KpiGrid;