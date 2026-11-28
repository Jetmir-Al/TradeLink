import { useState } from 'react';
import type { CSSProperties } from 'react';
import { Link, useNavigate } from 'react-router';
import Button from '../../../components/ui/Button/Button';
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge';
import { useToast } from '../../../components/ui/Toast/toastContext';
import { ArrowRight as IconArrowRight, Check as IconCheck, Plus as IconPlus } from 'lucide-react';
import { findSku, pluralUnit } from '../../../data/catalog';
import { LOW_STOCK_SKUS } from '../../../data/analytics';
import { appendToDraft } from '../../quick-order/utils/orderDraft';
import styles from './styles/LowStockPanel.module.css';

const ITEMS = LOW_STOCK_SKUS.map((skuCode) => findSku(skuCode)).filter((sku) => sku !== undefined);

const LowStockPanel = () => {
    const navigate = useNavigate();
    const { notify } = useToast();
    const [added, setAdded] = useState<string[]>([]);

    const handleAdd = (skuCode: string) => {
        const sku = findSku(skuCode);
        if (!sku) return;
        appendToDraft({ sku: sku.sku, qty: sku.moq });
        setAdded((current) => [...current, sku.sku]);
        notify({
            title: `${sku.sku} added to order`,
            description: `${sku.moq} × ${sku.name} (MOQ) queued in your Quick Order draft.`,
            tone: 'success',
            action: { label: 'Open matrix', onAction: () => navigate('/quick-order') }
        });
    };

    return (
        <article className={styles.card} aria-labelledby="low-stock-title">
            <header className={styles.header}>
                <h2 id="low-stock-title" className={styles.title}>
                    Low Stock Alerts
                </h2>
                <StatusBadge tone="warning">{ITEMS.length} SKUs</StatusBadge>
            </header>
            <p className={styles.caption}>Below reorder threshold at your warehouses. Add MOQ quantities straight to a draft order.</p>

            <ul className={styles.list}>
                {ITEMS.map((sku) => {
                    const isAdded = added.includes(sku.sku);
                    return (
                        <li key={sku.sku} className={styles.item}>
                            <div className={styles.itemHead}>
                                <span className="sku-code">{sku.sku}</span>
                                <Button
                                    variant="secondary"
                                    size="sm"
                                    disabled={isAdded}
                                    onClick={() => handleAdd(sku.sku)}
                                >
                                    {isAdded ? <IconCheck size={16} /> : <IconPlus size={16} />}
                                    {isAdded ? 'Added' : 'Add to Order'}
                                </Button>
                            </div>
                            <p className={styles.itemName}>{sku.name}</p>
                            <p className={styles.itemMeta}>
                                {sku.unitsOnHand} {pluralUnit(sku.unitLabel, sku.unitsOnHand)} left · MOQ {sku.moq}
                            </p>
                            <div
                                className={styles.meter}
                                role="img"
                                aria-label={`${sku.unitsOnHand} ${pluralUnit(sku.unitLabel, sku.unitsOnHand)} remaining`}
                            >
                                <span
                                    className={styles.meterFill}
                                    style={{ '--stock-size': `${Math.min(sku.unitsOnHand, 100)}%` } as CSSProperties}
                                />
                            </div>
                        </li>
                    );
                })}
            </ul>

            <footer className={styles.footer}>
                <Link to="/catalog" className={styles.reviewLink}>
                    Review inventory
                    <IconArrowRight size={16} />
                </Link>
            </footer>
        </article>
    );
};

export default LowStockPanel;