export type DraftLine = {
    sku: string;
    qty: number;
};

const STORAGE_KEY = 'tradelink-order-draft';

export const readDraft = (): DraftLine[] => {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw) as Array<Partial<DraftLine>>;
        if (!Array.isArray(parsed)) return [];
        return parsed.filter(
            (line): line is DraftLine =>
                typeof line.sku === 'string' && typeof line.qty === 'number' && line.qty > 0
        );
    } catch {
        return [];
    }
};

export const writeDraft = (lines: DraftLine[]): void => {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
        /* storage unavailable — draft bridge degrades to navigation only */
    }
};

export const appendToDraft = (line: DraftLine): void => {
    const current = readDraft();
    const existing = current.find((item) => item.sku === line.sku);
    writeDraft(
        existing
            ? current.map((item) => (item.sku === line.sku ? { ...item, qty: item.qty + line.qty } : item))
            : [...current, line]
    );
};

export const clearDraft = (): void => {
    try {
        localStorage.removeItem(STORAGE_KEY);
    } catch {
        /* storage unavailable — nothing to clear */
    }
};