import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge';
import { IconClock } from '../../../components/ui/Icons/Icons';
import { CATEGORY_LABELS, pluralUnit } from '../../../data/catalog';
import type { CatalogSku } from '../../../data/catalog';
import { formatCurrency } from '../../../utils/format';
import { stockPill, tierRangeLabel } from '../utils/catalogView';
import QuickAddControl from './QuickAddControl';
import styles from './styles/ProductCardGrid.module.css';

type ProductCardGridProps = {
    items: CatalogSku[];
    onInspect: (sku: CatalogSku) => void;
};

const ProductCardGrid = ({ items, onInspect }: ProductCardGridProps) => (
    <div className={styles.grid}>
        {items.map((sku) => {
            const pill = stockPill(sku);
            return (
                <article key={sku.sku} className={styles.card} aria-labelledby={`card-title-${sku.sku}`}>
                    <header className={styles.cardHead}>
                        <span className={`${styles.sku} sku-code`}>{sku.sku}</span>
                        <span className={styles.manufacturer} title={sku.manufacturer}>
                            {sku.manufacturer}
                        </span>
                    </header>

                    <h3 id={`card-title-${sku.sku}`} className={styles.nameWrap}>
                        <button
                            type="button"
                            className={styles.nameButton}
                            onClick={() => onInspect(sku)}
                            title={sku.name}
                        >
                            {sku.name}
                        </button>
                    </h3>
                    <p className={styles.packSpec}>
                        {sku.packSize} · {CATEGORY_LABELS[sku.category]} · MOQ{' '}
                        <span className="font-mono">{sku.moq}</span>
                    </p>

                    <div className={styles.metaRow}>
                        <StatusBadge tone={pill.tone}>{pill.label}</StatusBadge>
                        <span className={styles.leadTime}>
                            <IconClock size={14} />
                            {sku.leadTimeDays}-day lead
                        </span>
                    </div>

                    <table className={styles.tierTable}>
                        <caption className={styles.srOnly}>Volume pricing for {sku.sku}</caption>
                        <thead>
                            <tr>
                                <th scope="col">Qty ({pluralUnit(sku.unitLabel, 2)})</th>
                                <th scope="col" className={styles.tierNum}>
                                    Unit price
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {sku.tiers.map((tier, index) => (
                                <tr key={tier.minQty}>
                                    <td className="font-mono">{tierRangeLabel(sku, index)}</td>
                                    <td className={`${styles.tierNum} price-tag`}>{formatCurrency(tier.unitPrice)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <footer className={styles.cardFoot}>
                        <QuickAddControl sku={sku} fullWidth />
                    </footer>
                </article>
            );
        })}
    </div>
);

export default ProductCardGrid;