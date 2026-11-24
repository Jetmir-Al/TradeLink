import type { CSSProperties } from 'react';
import { CATEGORY_SPEND } from '../../../data/analytics';
import { formatCurrency } from '../../../utils/format';
import styles from './styles/CategorySpend.module.css';

const CategorySpend = () => {
    const total = CATEGORY_SPEND.reduce((sum, slice) => sum + slice.amount, 0);

    return (
        <article className={styles.card} aria-labelledby="category-spend-title">
            <header className={styles.cardHead}>
                <h2 id="category-spend-title" className={styles.title}>
                    Spend by Category
                </h2>
                <p className={styles.caption}>Share of wholesale spend · last 30 days</p>
            </header>

            <ul className={styles.list}>
                {CATEGORY_SPEND.map((slice) => (
                    <li key={slice.id} className={styles.row}>
                        <div className={styles.rowHead}>
                            <span className={styles.rowLabel}>{slice.label}</span>
                            <span className={[styles.rowValue, 'price-tag'].join(' ')}>
                                {formatCurrency(slice.amount)}
                            </span>
                        </div>
                        <div className={styles.track}>
                            <span
                                className={[styles.fill, styles[slice.id]].join(' ')}
                                style={{ '--bar-size': `${slice.percent}%` } as CSSProperties}
                            />
                        </div>
                        <p className={styles.percent}>{slice.percent}% of spend</p>
                    </li>
                ))}
            </ul>

            <p className={styles.total}>
                Total
                <span className={[styles.totalValue, 'price-tag'].join(' ')}>{formatCurrency(total)}</span>
            </p>
        </article>
    );
};

export default CategorySpend;