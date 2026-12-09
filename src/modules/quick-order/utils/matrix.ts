import { findSku, listPrice, tierPriceFor } from '../../../data/catalog';
import type { CatalogSku } from '../../../data/catalog';
import { FREIGHT_BASE, FREIGHT_PER_UNIT, FREIGHT_WAIVER_THRESHOLD } from '../../../data/orders';
import type { DraftLine } from './orderDraft';

export type MatrixRow = {
    id: number;
    skuQuery: string;
    qty: string;
};

let nextRowId = 0;

export const createRow = (skuQuery = '', qty = ''): MatrixRow => {
    nextRowId += 1;
    return { id: nextRowId, skuQuery, qty };
};

export const createRows = (count: number): MatrixRow[] =>
    Array.from({ length: count }, () => createRow());

export const SEED_LINES: DraftLine[] = [
    { sku: 'SKU-4409', qty: 12 },
    { sku: 'SKU-5102', qty: 30 },
    { sku: 'SKU-6204', qty: 6 },
    { sku: 'SKU-7301', qty: 40 },
    { sku: 'SKU-6217', qty: 12 }
];

export const rowsFromLines = (lines: DraftLine[]): MatrixRow[] =>
    lines.map((line) => createRow(line.sku, String(line.qty)));

export const rowSku = (row: MatrixRow): CatalogSku | undefined => findSku(row.skuQuery);

export const rowQty = (row: MatrixRow): number => {
    const parsed = Number.parseInt(row.qty, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
};

export type RowIssue = { kind: 'unknown-sku' | 'below-moq'; message: string };

export const rowIssue = (row: MatrixRow): RowIssue | null => {
    if (!row.skuQuery.trim()) return null;
    const sku = rowSku(row);
    if (!sku) return { kind: 'unknown-sku', message: `Unknown SKU "${row.skuQuery.trim()}"` };
    const qty = rowQty(row);
    if (qty < sku.moq) {
        return { kind: 'below-moq', message: `MOQ for ${sku.sku} is ${sku.moq} — enter ${sku.moq} or more` };
    }
    return null;
};

export type MatrixTotals = {
    totalSkus: number;
    totalUnits: number;
    listSubtotal: number;
    subtotal: number;
    discount: number;
    freight: number;
    grandTotal: number;
};

const round2 = (value: number): number => Math.round(value * 100) / 100;

export const computeTotals = (rows: MatrixRow[]): MatrixTotals => {
    let totalSkus = 0;
    let totalUnits = 0;
    let listSubtotal = 0;
    let subtotal = 0;

    for (const row of rows) {
        const sku = rowSku(row);
        const qty = rowQty(row);
        if (!sku || qty === 0) continue;
        totalSkus += 1;
        totalUnits += qty;
        listSubtotal += listPrice(sku) * qty;
        subtotal += tierPriceFor(sku, qty) * qty;
    }

    listSubtotal = round2(listSubtotal);
    subtotal = round2(subtotal);
    const freight =
        totalUnits === 0 || subtotal >= FREIGHT_WAIVER_THRESHOLD
            ? 0
            : round2(FREIGHT_BASE + totalUnits * FREIGHT_PER_UNIT);

    return {
        totalSkus,
        totalUnits,
        listSubtotal,
        subtotal,
        discount: round2(listSubtotal - subtotal),
        freight,
        grandTotal: round2(subtotal + freight)
    };
};

export type ParsedSkuText = {
    lines: DraftLine[];
    errors: string[];
};

export const parseSkuText = (text: string): ParsedSkuText => {
    const lines: DraftLine[] = [];
    const errors: string[] = [];

    text.split(/\r?\n/).forEach((rawLine, index) => {
        const trimmed = rawLine.trim();
        if (!trimmed) return;
        if (index === 0 && /^sku\s*[,\t]\s*qty/i.test(trimmed)) return;

        const parts = trimmed.split(/[,\t]/).map((part) => part.trim());
        const [skuPart = '', qtyPart = ''] = parts;
        const sku = findSku(skuPart);
        if (!sku) {
            errors.push(`Line ${index + 1}: unknown SKU "${skuPart}"`);
            return;
        }
        const qty = Number.parseInt(qtyPart, 10);
        if (!Number.isFinite(qty) || qty <= 0) {
            errors.push(`Line ${index + 1}: quantity for ${sku.sku} must be a positive number`);
            return;
        }
        const existing = lines.find((line) => line.sku === sku.sku);
        if (existing) existing.qty += qty;
        else lines.push({ sku: sku.sku, qty });
    });

    return { lines, errors };
};