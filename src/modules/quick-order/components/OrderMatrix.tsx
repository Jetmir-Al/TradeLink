import Button from '../../../components/ui/Button/Button';
import { Tooltip, TooltipContent, TooltipTrigger } from '../../../components/ui/Tooltip/Tooltip';
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge';
import { AlertTriangle as IconAlert, Plus as IconPlus, X as IconX } from 'lucide-react';
import { formatCurrency } from '../../../utils/format';
import { rowIssue, rowQty, rowSku } from '../utils/matrix';
import type { MatrixRow } from '../utils/matrix';
import { tierPriceFor } from '../../../data/catalog';
import SkuCombobox from './SkuCombobox';
import styles from './styles/OrderMatrix.module.css';

export type OrderMatrixProps = {
    rows: MatrixRow[];
    touched: ReadonlySet<number>;
    onUpdateRow: (id: number, patch: Partial<Pick<MatrixRow, 'skuQuery' | 'qty'>>) => void;
    onRemoveRow: (id: number) => void;
    onAddRows: (count: number) => void;
    onTouchRow: (id: number) => void;
};

const OrderMatrix = ({ rows, touched, onUpdateRow, onRemoveRow, onAddRows, onTouchRow }: OrderMatrixProps) => (
    <div className={styles.wrap}>
        <div className={styles.scroll} role="region" aria-labelledby="matrix-caption" tabIndex={0}>
            <table className={styles.table} id="order-matrix">
                <caption id="matrix-caption" className={styles.srOnly}>
                    Quick order matrix — enter SKUs and quantities to price each line
                </caption>
                <thead>
                    <tr>
                        <th scope="col" className={styles.indexCol}>#</th>
                        <th scope="col">SKU</th>
                        <th scope="col">Description &amp; Pack Size</th>
                        <th scope="col">Stock</th>
                        <th scope="col" className={styles.numCol}>Unit Price</th>
                        <th scope="col" className={styles.qtyCol}>Quantity</th>
                        <th scope="col" className={styles.numCol}>Line Total</th>
                        <th scope="col" className={styles.removeCol}>
                            <span className={styles.srOnly}>Remove</span>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {rows.map((row, index) => {
                        const sku = rowSku(row);
                        const qty = rowQty(row);
                        const issue = touched.has(row.id) ? rowIssue(row) : null;
                        const unitPrice = sku ? tierPriceFor(sku, Math.max(qty, 1)) : 0;

                        return (
                            <tr key={row.id} className={issue ? styles.rowInvalid : undefined}>
                                <td className={`${styles.indexCol} font-mono`}>{index + 1}</td>
                                <td className={styles.skuCell}>
                                    <SkuCombobox
                                        value={row.skuQuery}
                                        invalid={issue?.kind === 'unknown-sku'}
                                        ariaLabel={`SKU for row ${index + 1}`}
                                        onChange={(value) => onUpdateRow(row.id, { skuQuery: value })}
                                        onSelect={(selected) =>
                                            onUpdateRow(row.id, {
                                                skuQuery: selected.sku,
                                                qty: row.qty || String(selected.moq)
                                            })
                                        }
                                        onBlur={() => onTouchRow(row.id)}
                                    />
                                </td>
                                <td className={styles.descCell}>
                                    {sku ? (
                                        <>
                                            <span className={styles.descName}>{sku.name}</span>
                                            <span className={styles.descPack}>
                                                {sku.packSize} · {sku.supplier}
                                            </span>
                                        </>
                                    ) : (
                                        <span className={styles.dash}>—</span>
                                    )}
                                </td>
                                <td>
                                    {sku ? (
                                        <StatusBadge tone={sku.stockStatus === 'low-stock' ? 'warning' : 'success'}>
                                            {sku.stockStatus === 'low-stock' ? `${sku.unitsOnHand} left` : 'In Stock'}
                                        </StatusBadge>
                                    ) : (
                                        <span className={styles.dash}>—</span>
                                    )}
                                </td>
                                <td className={styles.numCol}>
                                    {sku ? (
                                        <Tooltip>
                                            <TooltipTrigger asChild>
                                                <span className={`${styles.priceButton} price-tag`} tabIndex={0}>
                                                    {formatCurrency(unitPrice)}
                                                </span>
                                            </TooltipTrigger>
                                            <TooltipContent side="top" className={styles.tierTip}>
                                                <span className={styles.tierTitle}>Volume tiers</span>
                                                {sku.tiers.map((tier) => (
                                                    <span key={tier.minQty} className={styles.tierRow}>
                                                        {tier.minQty}+ units
                                                        <span className={styles.tierValue}>
                                                            {formatCurrency(tier.unitPrice)}
                                                        </span>
                                                    </span>
                                                ))}
                                            </TooltipContent>
                                        </Tooltip>
                                    ) : (
                                        <span className={styles.dash}>—</span>
                                    )}
                                </td>
                                <td className={styles.qtyCol}>
                                    {sku ? (
                                        <div className={styles.qtyWrap}>
                                            <input
                                                type="number"
                                                min={1}
                                                inputMode="numeric"
                                                aria-label={`Quantity for ${sku.sku}, minimum order ${sku.moq}`}
                                                aria-invalid={issue?.kind === 'below-moq' ? 'true' : undefined}
                                                className={`${styles.qtyInput} matrix-input ${issue?.kind === 'below-moq' ? styles.qtyInvalid : ''}`}
                                                value={row.qty}
                                                onChange={(event) => onUpdateRow(row.id, { qty: event.target.value })}
                                                onBlur={() => onTouchRow(row.id)}
                                            />
                                            <span className={styles.moqHint}>MOQ {sku.moq}</span>
                                            {issue ? (
                                                <Tooltip>
                                                    <TooltipTrigger asChild>
                                                        <span
                                                            className={issue.kind === 'unknown-sku' ? styles.issueDanger : styles.issueWarning}
                                                            tabIndex={0}
                                                            role="img"
                                                            aria-label={issue.message}
                                                        >
                                                            <IconAlert size={16} />
                                                        </span>
                                                    </TooltipTrigger>
                                                    <TooltipContent side="top">{issue.message}</TooltipContent>
                                                </Tooltip>
                                            ) : null}
                                        </div>
                                    ) : (
                                        <input
                                            type="number"
                                            min={1}
                                            inputMode="numeric"
                                            aria-label={`Quantity for row ${index + 1}`}
                                            className={`${styles.qtyInput} matrix-input`}
                                            value={row.qty}
                                            disabled={!row.skuQuery.trim()}
                                            onChange={(event) => onUpdateRow(row.id, { qty: event.target.value })}
                                            onBlur={() => onTouchRow(row.id)}
                                        />
                                    )}
                                </td>
                                <td className={`${styles.numCol} price-tag`}>
                                    {sku && qty > 0 ? formatCurrency(unitPrice * qty) : <span className={styles.dash}>—</span>}
                                </td>
                                <td className={styles.removeCol}>
                                    <button
                                        type="button"
                                        className={styles.removeButton}
                                        aria-label={`Remove row ${index + 1}${sku ? ` (${sku.sku})` : ''}`}
                                        onClick={() => onRemoveRow(row.id)}
                                    >
                                        <IconX size={16} />
                                    </button>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
        <div className={styles.addRow}>
            <Button variant="secondary" size="sm" onClick={() => onAddRows(5)}>
                <IconPlus size={16} />
                Add 5 More Rows
            </Button>
        </div>
    </div>
);

export default OrderMatrix;