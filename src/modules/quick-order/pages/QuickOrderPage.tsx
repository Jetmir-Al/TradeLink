import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import Button from '../../../components/ui/Button/Button';
import { useToast } from '../../../components/ui/Toast/toastContext';
import { Check as IconCheck, Trash2 as IconTrash, Upload as IconUpload } from 'lucide-react';
import { COMPANY } from '../../../data/analytics';
import { tierPriceFor } from '../../../data/catalog';
import { formatCurrency } from '../../../utils/format';
import OrderMatrix from '../components/OrderMatrix';
import OrderSummary from '../components/OrderSummary';
import PasteSkusDialog from '../components/PasteSkusDialog';
import SubmitOrderDialog from '../components/SubmitOrderDialog';
import type { SubmitLine } from '../components/SubmitOrderDialog';
import { clearDraft, readDraft } from '../utils/orderDraft';
import type { DraftLine } from '../utils/orderDraft';
import {
    computeTotals,
    createRows,
    rowIssue,
    rowQty,
    rowSku,
    rowsFromLines,
    SEED_LINES
} from '../utils/matrix';
import type { MatrixRow, RowIssue } from '../utils/matrix';
import styles from './styles/QuickOrderPage.module.css';

const SUPPORTS_FOCUSGROUP = 'focusGroup' in HTMLElement.prototype;

const nextPoRef = (ref: string): string =>
    ref.replace(/(\d+)$/, (digits) => String(Number(digits) + 1).padStart(digits.length, '0'));

const QuickOrderPage = () => {
    const { notify } = useToast();
    const [rows, setRows] = useState<MatrixRow[]>(() => {
        const draft = readDraft();
        const lines = draft.length > 0 ? draft : SEED_LINES;
        return [...rowsFromLines(lines), ...createRows(2)];
    });
    const [draftLoaded] = useState(() => readDraft().length > 0);
    const [touched, setTouched] = useState<ReadonlySet<number>>(new Set());
    const [pasteOpen, setPasteOpen] = useState(false);
    const [submitOpen, setSubmitOpen] = useState(false);
    const [poRef, setPoRef] = useState('PO-2026-0150');
    const [terms, setTerms] = useState('Net 30');
    const [submitted, setSubmitted] = useState<{ ref: string; total: number } | null>(null);
    const toolbarRef = useRef<HTMLDivElement>(null);
    const didInitRef = useRef(false);

    useEffect(() => {
        if (didInitRef.current) return;
        didInitRef.current = true;
        clearDraft();
        if (draftLoaded) {
            notify({
                title: 'Draft loaded',
                description: 'SKUs queued from the dashboard were added to this matrix.',
                tone: 'info'
            });
        }
    }, [draftLoaded, notify]);

    useEffect(() => {
        const toolbar = toolbarRef.current;
        if (!toolbar) return;
        if (SUPPORTS_FOCUSGROUP) {
            toolbar.setAttribute('focusgroup', 'toolbar wrap');
        } else {
            toolbar.querySelectorAll<HTMLButtonElement>('button').forEach((button, index) => {
                button.tabIndex = index === 0 ? 0 : -1;
            });
        }
    }, []);

    const totals = computeTotals(rows);
    const issues = rows
        .map((row) => rowIssue(row))
        .filter((issue): issue is RowIssue => issue !== null)
        .map((issue) => issue.message);

    const submitLines: SubmitLine[] = rows.flatMap((row) => {
        const sku = rowSku(row);
        const qty = rowQty(row);
        if (!sku || qty === 0) return [];
        return [{ sku: sku.sku, name: sku.name, qty, lineTotal: tierPriceFor(sku, qty) * qty }];
    });

    const updateRow = (id: number, patch: Partial<Pick<MatrixRow, 'skuQuery' | 'qty'>>) => {
        setRows((current) => current.map((row) => (row.id === id ? { ...row, ...patch } : row)));
        setTouched((current) => {
            if (!current.has(id)) return current;
            const next = new Set(current);
            next.delete(id);
            return next;
        });
    };

    const touchRow = (id: number) => {
        setTouched((current) => (current.has(id) ? current : new Set(current).add(id)));
    };

    const removeRow = (id: number) => {
        const index = rows.findIndex((row) => row.id === id);
        if (index === -1) return;
        const removed = rows[index];
        setRows((current) => current.filter((row) => row.id !== id));
        notify({
            title: `Removed ${removed.skuQuery.trim() || `row ${index + 1}`}`,
            tone: 'info',
            action: {
                label: 'Undo',
                onAction: () =>
                    setRows((current) => {
                        const next = [...current];
                        next.splice(Math.min(index, next.length), 0, removed);
                        return next;
                    })
            }
        });
    };

    const clearMatrix = () => {
        if (!rows.some((row) => row.skuQuery.trim())) return;
        const previous = rows;
        setRows(createRows(2));
        setTouched(new Set());
        notify({
            title: 'Matrix cleared',
            description: 'All rows were removed.',
            tone: 'warning',
            action: { label: 'Undo', onAction: () => setRows(previous) }
        });
    };

    const applyPaste = (lines: DraftLine[]) => {
        setRows((current) => {
            const merged = new Map<string, number>();
            for (const row of current) {
                const sku = rowSku(row);
                const qty = rowQty(row);
                if (sku && qty > 0) merged.set(sku.sku, (merged.get(sku.sku) ?? 0) + qty);
            }
            for (const line of lines) merged.set(line.sku, (merged.get(line.sku) ?? 0) + line.qty);
            const mergedLines = [...merged].map(([sku, qty]) => ({ sku, qty }));
            return [...rowsFromLines(mergedLines), ...createRows(2)];
        });
        setTouched(new Set());
        notify({
            title: `${lines.length} ${lines.length === 1 ? 'SKU' : 'SKUs'} added to matrix`,
            tone: 'success'
        });
    };

    const confirmSubmit = () => {
        setSubmitted({ ref: poRef, total: totals.grandTotal });
        setRows(createRows(2));
        setTouched(new Set());
        clearDraft();
        setSubmitOpen(false);
        setPoRef((current) => nextPoRef(current));
        notify({
            title: 'Purchase order submitted',
            description: 'Suppliers will confirm within 1 business day.',
            tone: 'success'
        });
    };

    const handleToolbarKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        if (SUPPORTS_FOCUSGROUP) return;
        const toolbar = toolbarRef.current;
        if (!toolbar) return;
        const buttons = [...toolbar.querySelectorAll<HTMLButtonElement>('button:not(:disabled)')];
        const currentIndex = buttons.indexOf(document.activeElement as HTMLButtonElement);
        if (currentIndex === -1) return;

        let nextIndex: number | null = null;
        if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % buttons.length;
        else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + buttons.length) % buttons.length;
        else if (event.key === 'Home') nextIndex = 0;
        else if (event.key === 'End') nextIndex = buttons.length - 1;

        if (nextIndex !== null) {
            event.preventDefault();
            buttons.forEach((button, index) => {
                button.tabIndex = index === nextIndex ? 0 : -1;
            });
            buttons[nextIndex].focus();
        }
    };

    const handleToolbarFocus = () => {
        if (SUPPORTS_FOCUSGROUP) return;
        const toolbar = toolbarRef.current;
        if (!toolbar) return;
        toolbar.querySelectorAll<HTMLButtonElement>('button').forEach((button) => {
            button.tabIndex = button === document.activeElement ? 0 : -1;
        });
    };

    return (
        <section className={styles.page} aria-labelledby="quick-order-title">
            <header className={styles.header}>
                <div className={styles.heading}>
                    <p className={styles.eyebrow}>
                        Quick Order · {COMPANY.buyerId}
                    </p>
                    <h1 id="quick-order-title" className={styles.title}>
                        Quick Order Matrix
                    </h1>
                    <p className={styles.subtitle}>
                        Bulk SKU entry with live volume-tier pricing · {COMPANY.name}
                    </p>
                </div>
                <div
                    ref={toolbarRef}
                    className={styles.toolbar}
                    role="toolbar"
                    aria-label="Quick order actions"
                    aria-controls="order-matrix"
                    onKeyDown={handleToolbarKeyDown}
                    onFocusCapture={handleToolbarFocus}
                >
                    <Button variant="secondary" onClick={() => setPasteOpen(true)}>
                        <IconUpload size={18} />
                        Upload CSV / Paste SKUs
                    </Button>
                    <Button variant="ghost" onClick={clearMatrix}>
                        <IconTrash size={18} />
                        Clear Matrix
                    </Button>
                </div>
            </header>

            {submitted ? (
                <div className={styles.success} role="status">
                    <span className={styles.successIcon}>
                        <IconCheck size={18} />
                    </span>
                    <div className={styles.successBody}>
                        <p className={styles.successTitle}>
                            <span className="order-number">{submitted.ref}</span> submitted ·{' '}
                            <span className="price-tag">{formatCurrency(submitted.total)}</span>
                        </p>
                        <p className={styles.successText}>Suppliers will confirm within 1 business day.</p>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => setSubmitted(null)}>
                        Start another order
                    </Button>
                </div>
            ) : null}

            <div className={styles.layout}>
                <OrderMatrix
                    rows={rows}
                    touched={touched}
                    onUpdateRow={updateRow}
                    onRemoveRow={removeRow}
                    onAddRows={(count) => setRows((current) => [...current, ...createRows(count)])}
                    onTouchRow={touchRow}
                />
                <OrderSummary
                    totals={totals}
                    issues={issues}
                    poRef={poRef}
                    terms={terms}
                    onPoRefChange={setPoRef}
                    onTermsChange={setTerms}
                    onSubmit={() => setSubmitOpen(true)}
                />
            </div>

            <PasteSkusDialog open={pasteOpen} onOpenChange={setPasteOpen} onApply={applyPaste} />
            <SubmitOrderDialog
                open={submitOpen}
                onOpenChange={setSubmitOpen}
                onConfirm={confirmSubmit}
                poRef={poRef}
                terms={terms}
                totals={totals}
                lines={submitLines}
            />
        </section>
    );
};

export default QuickOrderPage;