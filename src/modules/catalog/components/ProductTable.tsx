import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge';
import { Tooltip, TooltipContent, TooltipTrigger } from '../../../components/ui/Tooltip/Tooltip';
import { ChevronDown as IconChevronDown, ChevronsUpDown as IconSort } from 'lucide-react';
import { CATEGORY_LABELS, listPrice, pluralUnit } from '../../../data/catalog';
import type { CatalogSku } from '../../../data/catalog';
import { formatCurrency } from '../../../utils/format';
import { stockPill, tierRangeLabel } from '../utils/catalogView';
import type { CatalogSortKey, SortDirection } from '../utils/catalogView';
import QuickAddControl from './QuickAddControl';
import styles from './styles/ProductTable.module.css';

type ProductTableProps = {
    items: CatalogSku[];
    sortKey: CatalogSortKey;
    sortDirection: SortDirection;
    onSort: (key: CatalogSortKey) => void;
    onInspect: (sku: CatalogSku) => void;
};

const ProductTable = ({ items, sortKey, sortDirection, onSort, onInspect }: ProductTableProps) => {
    const sortableHeader = (key: CatalogSortKey, label: string, numeric = false) => (
        <th
            scope="col"
            aria-sort={sortKey === key ? sortDirection : undefined}
            className={numeric ? styles.numCol : undefined}
        >
            <button type="button" className={styles.sortButton} onClick={() => onSort(key)}>
                {label}
                <IconSort size={14} className={styles.sortNeutral} />
                <IconChevronDown size={14} className={styles.sortActive} />
            </button>
        </th>
    );

    return (
        <div className={styles.tableScroll} role="region" aria-labelledby="catalog-table-caption" tabIndex={0}>
            <table className={styles.table}>
                <caption id="catalog-table-caption" className={styles.srOnly}>
                    Wholesale catalog with sortable columns, stock levels, volume pricing, and quick add to order
                </caption>
                <thead>
                    <tr>
                        {sortableHeader('sku', 'SKU / Manufacturer')}
                        {sortableHeader('name', 'Product')}
                        {sortableHeader('stock', 'Stock', true)}
                        {sortableHeader('price', 'Unit Price', true)}
                        <th scope="col">Add to Order</th>
                    </tr>
                </thead>
                <tbody>
                    {items.map((sku) => {
                        const pill = stockPill(sku);
                        return (
                            <tr key={sku.sku}>
                                <th scope="row" className={styles.rowHead}>
                                    <button
                                        type="button"
                                        className={`${styles.skuButton} sku-code`}
                                        onClick={() => onInspect(sku)}
                                    >
                                        {sku.sku}
                                    </button>
                                    <span className={styles.manufacturer}>{sku.manufacturer}</span>
                                </th>
                                <td className={styles.productCell}>
                                    <button
                                        type="button"
                                        className={styles.nameButton}
                                        onClick={() => onInspect(sku)}
                                        title={sku.name}
                                    >
                                        {sku.name}
                                    </button>
                                    <span className={styles.packSpec}>
                                        {sku.packSize} · {CATEGORY_LABELS[sku.category]}
                                    </span>
                                </td>
                                <td className={styles.numCol}>
                                    <StatusBadge tone={pill.tone}>{pill.label}</StatusBadge>
                                </td>
                                <td className={`${styles.numCol} ${styles.priceCell}`}>
                                    <Tooltip>
                                        <TooltipTrigger asChild>
                                            <button
                                                type="button"
                                                className={styles.priceButton}
                                                aria-label={`Unit price ${formatCurrency(listPrice(sku))} per ${sku.unitLabel}, view volume tiers for ${sku.sku}`}
                                            >
                                                <span className="price-tag">{formatCurrency(listPrice(sku))}</span>
                                                <span className={styles.perUnit}>/{sku.unitLabel}</span>
                                            </button>
                                        </TooltipTrigger>
                                        <TooltipContent side="top" className={styles.tierTip}>
                                            <p className={styles.tierTipTitle}>Volume tiers · per {sku.unitLabel}</p>
                                            {sku.tiers.map((tier, index) => (
                                                <p key={tier.minQty} className={styles.tierTipRow}>
                                                    <span>
                                                        {tierRangeLabel(sku, index)} {pluralUnit(sku.unitLabel, 2)}
                                                    </span>
                                                    <span className={styles.tierTipPrice}>{formatCurrency(tier.unitPrice)}</span>
                                                </p>
                                            ))}
                                        </TooltipContent>
                                    </Tooltip>
                                </td>
                                <td className={styles.addCell}>
                                    <QuickAddControl sku={sku} />
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
};

export default ProductTable;