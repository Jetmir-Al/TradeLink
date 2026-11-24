import { useState } from 'react';
import { Link } from 'react-router';
import Button from '../../../components/ui/Button/Button';
import { IconPlus } from '../../../components/ui/Icons/Icons';
import { COMPANY, DATE_RANGES, RANGE_KPIS } from '../../../data/analytics';
import type { DateRangeId } from '../../../data/analytics';
import CategorySpend from '../components/CategorySpend';
import KpiGrid from '../components/KpiGrid';
import LowStockPanel from '../components/LowStockPanel';
import RecentOrdersTable from '../components/RecentOrdersTable';
import SpendTrendChart from '../components/SpendTrendChart';
import styles from './styles/DashboardPage.module.css';

const DashboardPage = () => {
    const [range, setRange] = useState<DateRangeId>('last-30');
    const activeRange = DATE_RANGES.find((item) => item.id === range) ?? DATE_RANGES[0];

    return (
        <section className={styles.page} aria-labelledby="dashboard-title">
            <header className={styles.header}>
                <div className={styles.heading}>
                    <p className={styles.eyebrow}>
                        {COMPANY.context} · {COMPANY.buyerId}
                    </p>
                    <h1 id="dashboard-title" className={styles.title}>
                        {COMPANY.name}
                    </h1>
                    <p className={styles.subtitle}>Procurement overview · {activeRange.caption}</p>
                </div>
                <div className={styles.controls}>
                    <div className={styles.rangeGroup} role="group" aria-label="Date range">
                        {DATE_RANGES.map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                className={styles.rangeButton}
                                aria-pressed={range === item.id}
                                onClick={() => setRange(item.id)}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                    <Button asChild variant="primary">
                        <Link to="/quick-order">
                            <IconPlus size={18} />
                            New Quick Order
                        </Link>
                    </Button>
                </div>
            </header>

            <KpiGrid kpis={RANGE_KPIS[range]} />

            <div className={styles.analyticsRow}>
                <SpendTrendChart />
                <CategorySpend />
            </div>

            <div className={styles.actionRow}>
                <RecentOrdersTable />
                <LowStockPanel />
            </div>
        </section>
    );
};

export default DashboardPage;