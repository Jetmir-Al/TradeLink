import { useState } from 'react';
import Button from '../../../components/ui/Button/Button';
import { LayoutGrid as IconGrid, Rows3 as IconRows, Search as IconSearch } from 'lucide-react';
import { CATALOG, CATEGORY_LABELS } from '../../../data/catalog';
import type { CatalogSku, CategoryId } from '../../../data/catalog';
import FilterPopover from '../components/FilterPopover';
import ProductCardGrid from '../components/ProductCardGrid';
import ProductSpecDialog from '../components/ProductSpecDialog';
import ProductTable from '../components/ProductTable';
import {
    compareSkus,
    matchesStock,
    SORT_LABELS,
    STOCK_FILTER_LABELS
} from '../utils/catalogView';
import type {
    CatalogSortKey,
    CategoryFilter,
    SortDirection,
    StockFilter
} from '../utils/catalogView';
import styles from './styles/CatalogPage.module.css';

const CATEGORY_OPTIONS = [
    { value: 'all', label: 'All Categories' },
    ...(Object.entries(CATEGORY_LABELS) as Array<[CategoryId, string]>).map(([value, label]) => ({
        value,
        label
    }))
];

const STOCK_OPTIONS = (Object.entries(STOCK_FILTER_LABELS) as Array<[StockFilter, string]>).map(
    ([value, label]) => ({ value, label })
);

const CatalogPage = () => {
    const [query, setQuery] = useState('');
    const [category, setCategory] = useState<CategoryFilter>('all');
    const [stock, setStock] = useState<StockFilter>('all');
    const [view, setView] = useState<'table' | 'grid'>('table');
    const [sortKey, setSortKey] = useState<CatalogSortKey>('sku');
    const [sortDirection, setSortDirection] = useState<SortDirection>('ascending');
    const [inspectSku, setInspectSku] = useState<CatalogSku | null>(null);
    const [announcement, setAnnouncement] = useState('');

    const normalizedQuery = query.trim().toLowerCase();
    const items = CATALOG.filter((sku) => {
        const matchesQuery =
            !normalizedQuery ||
            sku.sku.toLowerCase().includes(normalizedQuery) ||
            sku.name.toLowerCase().includes(normalizedQuery) ||
            sku.manufacturer.toLowerCase().includes(normalizedQuery);
        const matchesCategory = category === 'all' || sku.category === category;
        return matchesQuery && matchesCategory && matchesStock(sku, stock);
    }).sort((a, b) => compareSkus(a, b, sortKey) * (sortDirection === 'ascending' ? 1 : -1));

    const hasFilters = normalizedQuery !== '' || category !== 'all' || stock !== 'all';

    const handleSort = (key: CatalogSortKey) => {
        const direction: SortDirection =
            sortKey === key && sortDirection === 'ascending' ? 'descending' : 'ascending';
        setSortKey(key);
        setSortDirection(direction);
        setAnnouncement(`Sorted by ${SORT_LABELS[key]}, ${direction}, ${items.length} products`);
    };

    const clearFilters = () => {
        setQuery('');
        setCategory('all');
        setStock('all');
        setAnnouncement(`Filters cleared, ${CATALOG.length} products shown`);
    };

    return (
        <section className={styles.page} aria-labelledby="catalog-title">
            <header className={styles.header}>
                <div className={styles.heading}>
                    <p className={styles.eyebrow}>Catalog &amp; Inventory</p>
                    <h1 id="catalog-title" className={styles.title}>
                        Wholesale Catalog
                    </h1>
                    <p className={styles.subtitle}>
                        {CATALOG.length} industrial SKUs · live stock levels · volume-tier pricing
                    </p>
                </div>
            </header>

            <div className={styles.toolbarCard}>
                <div className={styles.toolbar} role="group" aria-label="Search and filter catalog">
                    <div className={styles.searchWrap}>
                        <IconSearch size={16} className={styles.searchIcon} />
                        <input
                            type="search"
                            className={styles.searchInput}
                            placeholder="Search by SKU, Manufacturer, or Part Name..."
                            aria-label="Search catalog"
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                        />
                    </div>
                    <FilterPopover
                        label="Category"
                        value={category}
                        options={CATEGORY_OPTIONS}
                        onChange={(value) => setCategory(value as CategoryFilter)}
                    />
                    <FilterPopover
                        label="Stock"
                        value={stock}
                        options={STOCK_OPTIONS}
                        onChange={(value) => setStock(value as StockFilter)}
                    />
                    <div className={styles.viewToggle} role="group" aria-label="View mode">
                        <button
                            type="button"
                            className={styles.viewButton}
                            aria-pressed={view === 'table'}
                            onClick={() => setView('table')}
                        >
                            <IconRows size={16} />
                            List
                        </button>
                        <button
                            type="button"
                            className={styles.viewButton}
                            aria-pressed={view === 'grid'}
                            onClick={() => setView('grid')}
                        >
                            <IconGrid size={16} />
                            Cards
                        </button>
                    </div>
                </div>

                <div className={styles.metaRow}>
                    <span className={styles.count}>
                        Showing <span className="font-mono">{items.length}</span> of{' '}
                        <span className="font-mono">{CATALOG.length}</span> SKUs
                    </span>
                    {hasFilters ? (
                        <Button variant="ghost" size="sm" onClick={clearFilters}>
                            Clear filters
                        </Button>
                    ) : null}
                </div>
            </div>

            {items.length === 0 ? (
                <div className={styles.empty} role="status">
                    <p className={styles.emptyTitle}>No products match your filters.</p>
                    <p className={styles.emptyText}>
                        Try a different SKU, manufacturer, or relax the category and stock filters.
                    </p>
                    <Button variant="secondary" onClick={clearFilters}>
                        Clear filters
                    </Button>
                </div>
            ) : view === 'table' ? (
                <ProductTable
                    items={items}
                    sortKey={sortKey}
                    sortDirection={sortDirection}
                    onSort={handleSort}
                    onInspect={setInspectSku}
                />
            ) : (
                <ProductCardGrid items={items} onInspect={setInspectSku} />
            )}

            <p role="status" className={styles.srOnly}>
                {announcement}
            </p>

            <ProductSpecDialog sku={inspectSku} onClose={() => setInspectSku(null)} />
        </section>
    );
};

export default CatalogPage;