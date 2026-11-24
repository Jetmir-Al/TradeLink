import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle
} from '../../../components/ui/Dialog/Dialog';
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge';
import { CATEGORY_LABELS, listPrice, pluralUnit } from '../../../data/catalog';
import type { CatalogSku } from '../../../data/catalog';
import { formatCurrency, formatInteger } from '../../../utils/format';
import { stockPill, tierRangeLabel } from '../utils/catalogView';
import QuickAddControl from './QuickAddControl';
import styles from './styles/ProductSpecDialog.module.css';

type ProductSpecDialogProps = {
    sku: CatalogSku | null;
    onClose: () => void;
};

const ProductSpecDialog = ({ sku, onClose }: ProductSpecDialogProps) => (
    <Dialog open={sku !== null} onOpenChange={(open) => { if (!open) onClose(); }}>
        {sku ? (
            <DialogContent className={styles.sheet}>
                <DialogTitle>{sku.name}</DialogTitle>
                <DialogDescription>
                    {sku.manufacturer} · <span className="sku-code">{sku.sku}</span> · {CATEGORY_LABELS[sku.category]}
                </DialogDescription>

                <div className={styles.statusRow}>
                    <StatusBadge tone={stockPill(sku).tone}>{stockPill(sku).label}</StatusBadge>
                    <StatusBadge tone={sku.backorderable ? 'info' : 'neutral'}>
                        {sku.backorderable ? 'Backorderable' : 'No backorders'}
                    </StatusBadge>
                    <span className={styles.supplier}>Sold via {sku.supplier}</span>
                </div>

                <h3 className={styles.sectionTitle}>Specifications</h3>
                <dl className={styles.specGrid}>
                    <div className={styles.specItem}>
                        <dt>Dimensions</dt>
                        <dd>{sku.specs.dimensions}</dd>
                    </div>
                    <div className={styles.specItem}>
                        <dt>Material grade</dt>
                        <dd>{sku.specs.material}</dd>
                    </div>
                    <div className={styles.specItem}>
                        <dt>Standard</dt>
                        <dd>{sku.specs.standard}</dd>
                    </div>
                    <div className={styles.specItem}>
                        <dt>Weight</dt>
                        <dd>{sku.specs.weight}</dd>
                    </div>
                    <div className={styles.specItem}>
                        <dt>Pack size</dt>
                        <dd>{sku.packSize}</dd>
                    </div>
                    <div className={styles.specItem}>
                        <dt>Minimum order</dt>
                        <dd>
                            <span className="font-mono">{sku.moq}</span> {pluralUnit(sku.unitLabel, sku.moq)}
                        </dd>
                    </div>
                    <div className={styles.specItem}>
                        <dt>Lead time</dt>
                        <dd>
                            <span className="font-mono">{sku.leadTimeDays}</span> business days
                        </dd>
                    </div>
                    <div className={styles.specItem}>
                        <dt>On hand</dt>
                        <dd>
                            <span className="font-mono">{formatInteger(sku.unitsOnHand)}</span>{' '}
                            {pluralUnit(sku.unitLabel, sku.unitsOnHand)}
                        </dd>
                    </div>
                </dl>

                <h3 className={styles.sectionTitle}>Volume discount schedule</h3>
                <table className={styles.tierTable}>
                    <caption className={styles.srOnly}>
                        Volume discount tiers for {sku.sku}, price per {sku.unitLabel}
                    </caption>
                    <thead>
                        <tr>
                            <th scope="col">Quantity ({pluralUnit(sku.unitLabel, 2)})</th>
                            <th scope="col" className={styles.num}>
                                Unit price
                            </th>
                            <th scope="col" className={styles.num}>
                                Savings
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {sku.tiers.map((tier, index) => {
                            const savings = (1 - tier.unitPrice / listPrice(sku)) * 100;
                            return (
                                <tr key={tier.minQty}>
                                    <td className="font-mono">{tierRangeLabel(sku, index)}</td>
                                    <td className={`${styles.num} price-tag`}>{formatCurrency(tier.unitPrice)}</td>
                                    <td className={`${styles.num} ${styles.savings} font-mono`}>
                                        {index === 0 ? '—' : `−${savings.toFixed(1)}%`}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>

                <footer className={styles.footer}>
                    <p className={styles.footerNote}>
                        Ships in {sku.leadTimeDays} business days from {sku.supplier}.
                    </p>
                    <QuickAddControl sku={sku} fullWidth />
                </footer>
            </DialogContent>
        ) : null}
    </Dialog>
);

export default ProductSpecDialog;