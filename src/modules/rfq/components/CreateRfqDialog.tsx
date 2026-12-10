import { useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Plus as IconPlus, Send as IconSend, Trash2 as IconTrash } from 'lucide-react';
import Button from '../../../components/ui/Button/Button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../../../components/ui/Dialog/Dialog';
import SelectField from '../../../components/ui/SelectField/SelectField';
import TextField from '../../../components/ui/TextField/TextField';
import { CATALOG, findSku, tierPriceFor } from '../../../data/catalog';
import { TRADING_PARTNERS } from '../../../data/partners';
import type { RfqTerms } from '../../../data/rfq';
import { formatCurrency, formatInteger } from '../../../utils/format';
import styles from './styles/CreateRfqDialog.module.css';

export type CreateRfqLine = {
    sku: string;
    description: string;
    qty: number;
    targetPrice: number;
};

export type CreateRfqDraft = {
    subject: string;
    supplier: string;
    desiredDelivery: string;
    validUntil: string;
    terms: RfqTerms;
    notes: string;
    lines: CreateRfqLine[];
};

type CreateRfqDialogProps = {
    open: boolean;
    onClose: () => void;
    onCreate: (draft: CreateRfqDraft) => void;
};

const SUPPLIER_OPTIONS = TRADING_PARTNERS.filter((partner) => partner.status === 'verified').map((partner) => ({
    value: partner.name,
    label: partner.name
}));

const TERMS_OPTIONS = [
    { value: 'Net 30', label: 'Net 30' },
    { value: 'Net 60', label: 'Net 60' }
];

type DraftRow = {
    key: number;
    sku: string;
    description: string;
    qty: string;
    targetPrice: string;
};

const emptyRow = (key: number): DraftRow => ({ key, sku: '', description: '', qty: '', targetPrice: '' });

const rowComplete = (row: DraftRow): boolean =>
    row.sku !== '' && Number(row.qty) > 0 && Number(row.targetPrice) > 0;

const rowEmpty = (row: DraftRow): boolean =>
    row.sku === '' && row.description.trim() === '' && row.qty.trim() === '' && row.targetPrice.trim() === '';

const CreateRfqForm = ({ onClose, onCreate }: Omit<CreateRfqDialogProps, 'open'>) => {
    const [subject, setSubject] = useState('');
    const [supplier, setSupplier] = useState('');
    const [desiredDelivery, setDesiredDelivery] = useState('');
    const [validUntil, setValidUntil] = useState('');
    const [terms, setTerms] = useState<RfqTerms>('Net 30');
    const [notes, setNotes] = useState('');
    const [rows, setRows] = useState<DraftRow[]>(() => [emptyRow(1)]);
    const [submitted, setSubmitted] = useState(false);
    const nextKey = useRef(2);

    const supplierSkus = CATALOG.filter((item) => item.supplier === supplier);
    const completeRows = rows.filter(rowComplete);
    const totalUnits = completeRows.reduce((sum, row) => sum + Number(row.qty), 0);
    const targetTotal = completeRows.reduce((sum, row) => sum + Number(row.qty) * Number(row.targetPrice), 0);

    const errors = {
        subject: subject.trim() === '' ? 'Give the RFQ a project subject.' : '',
        supplier: supplier === '' ? 'Select a verified supplier.' : '',
        desiredDelivery: desiredDelivery === '' ? 'Pick a desired delivery date.' : '',
        validUntil: validUntil === '' ? 'Set a quote expiration date.' : '',
        lines:
            completeRows.length === 0
                ? 'Add at least one line with a SKU, quantity, and target price.'
                : rows.some((row) => !rowEmpty(row) && !rowComplete(row))
                  ? 'Finish or remove incomplete line items.'
                  : ''
    };
    const hasErrors = Object.values(errors).some(Boolean);

    const updateRow = (key: number, patch: Partial<DraftRow>) =>
        setRows((current) => current.map((row) => (row.key === key ? { ...row, ...patch } : row)));

    const handleSkuChange = (key: number, skuCode: string) => {
        const sku = findSku(skuCode);
        updateRow(key, {
            sku: skuCode,
            description: sku?.name ?? '',
            targetPrice: sku ? String(tierPriceFor(sku, Math.max(Number(rows.find((row) => row.key === key)?.qty) || sku.moq, sku.moq))) : ''
        });
    };

    const handleSupplierChange = (name: string) => {
        setSupplier(name);
        setRows((current) => current.map((row) => ({ ...row, sku: '', description: '', targetPrice: '' })));
    };

    const addRow = () => {
        setRows((current) => [...current, emptyRow(nextKey.current)]);
        nextKey.current += 1;
    };

    const removeRow = (key: number) => setRows((current) => current.filter((row) => row.key !== key));

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        setSubmitted(true);
        if (hasErrors) return;
        onCreate({
            subject: subject.trim(),
            supplier,
            desiredDelivery,
            validUntil,
            terms,
            notes: notes.trim(),
            lines: completeRows.map((row) => ({
                sku: row.sku,
                description: row.description.trim() || findSku(row.sku)?.name || row.sku,
                qty: Number(row.qty),
                targetPrice: Number(row.targetPrice)
            }))
        });
    };

    return (
        <DialogContent className={styles.sheet}>
            <DialogTitle>Create New RFQ</DialogTitle>
            <DialogDescription>
                Request custom bulk pricing from a verified supplier. They respond with a counter-quote you can accept,
                counter, or let expire.
            </DialogDescription>

            <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <TextField
                    label="RFQ Title / Subject"
                    required
                    placeholder="e.g. Q1 Bearing Restock — Automation Line 2"
                    value={subject}
                    onChange={(event) => setSubject(event.target.value)}
                    error={submitted ? errors.subject : undefined}
                    autoFocus
                />

                <div className={styles.fieldGrid}>
                    <SelectField
                        label="Supplier"
                        required
                        placeholder="Select a verified supplier"
                        options={SUPPLIER_OPTIONS}
                        value={supplier}
                        onChange={(event) => handleSupplierChange(event.target.value)}
                        error={submitted ? errors.supplier : undefined}
                    />
                    <SelectField
                        label="Target Payment Terms"
                        options={TERMS_OPTIONS}
                        value={terms}
                        onChange={(event) => setTerms(event.target.value as RfqTerms)}
                    />
                    <TextField
                        label="Desired Delivery Date"
                        required
                        type="date"
                        min="2026-11-25"
                        value={desiredDelivery}
                        onChange={(event) => setDesiredDelivery(event.target.value)}
                        error={submitted ? errors.desiredDelivery : undefined}
                    />
                    <TextField
                        label="Quote Expiration Date"
                        required
                        type="date"
                        min="2026-11-25"
                        value={validUntil}
                        onChange={(event) => setValidUntil(event.target.value)}
                        error={submitted ? errors.validUntil : undefined}
                        hint="Supplier pricing is void after this date."
                    />
                </div>

                <fieldset className={styles.lines}>
                    <legend className={styles.linesLegend}>Line Items</legend>
                    {supplier === '' ? (
                        <p className={styles.linesHint}>Select a supplier to load their catalog SKUs.</p>
                    ) : null}
                    <div className={styles.lineHead} aria-hidden="true">
                        <span>SKU</span>
                        <span>Product Description</span>
                        <span>Qty</span>
                        <span>Target Unit Price</span>
                        <span />
                    </div>
                    {rows.map((row) => {
                        const sku = findSku(row.sku);
                        return (
                            <div key={row.key} className={styles.lineRow}>
                                <select
                                    className={styles.lineSelect}
                                    aria-label="Line SKU"
                                    value={row.sku}
                                    disabled={supplier === ''}
                                    onChange={(event) => handleSkuChange(row.key, event.target.value)}
                                >
                                    <option value="">Select SKU…</option>
                                    {supplierSkus.map((item) => (
                                        <option key={item.sku} value={item.sku}>
                                            {item.sku}
                                        </option>
                                    ))}
                                </select>
                                <input
                                    className={styles.lineInput}
                                    aria-label="Product description"
                                    placeholder={sku ? sku.name : 'Auto-filled from catalog'}
                                    value={row.description}
                                    onChange={(event) => updateRow(row.key, { description: event.target.value })}
                                />
                                <input
                                    className={`${styles.lineInput} ${styles.lineNum}`}
                                    aria-label="Requested quantity"
                                    type="number"
                                    min={1}
                                    inputMode="numeric"
                                    placeholder="0"
                                    value={row.qty}
                                    onChange={(event) => updateRow(row.key, { qty: event.target.value })}
                                />
                                <input
                                    className={`${styles.lineInput} ${styles.lineNum}`}
                                    aria-label="Target unit price"
                                    type="number"
                                    min={0}
                                    step="0.01"
                                    inputMode="decimal"
                                    placeholder="0.00"
                                    value={row.targetPrice}
                                    onChange={(event) => updateRow(row.key, { targetPrice: event.target.value })}
                                />
                                <button
                                    type="button"
                                    className={styles.removeLine}
                                    aria-label="Remove line item"
                                    disabled={rows.length === 1}
                                    onClick={() => removeRow(row.key)}
                                >
                                    <IconTrash size={15} />
                                </button>
                                {sku ? (
                                    <p className={styles.lineMeta}>
                                        Catalog tier at qty: <span className="font-mono">{formatCurrency(tierPriceFor(sku, Math.max(Number(row.qty) || sku.moq, sku.moq)))}</span>
                                        {' '}· MOQ <span className="font-mono">{sku.moq}</span> · {sku.packSize}
                                    </p>
                                ) : null}
                            </div>
                        );
                    })}
                    <div className={styles.linesFooter}>
                        <Button type="button" variant="secondary" size="sm" onClick={addRow} disabled={supplier === ''}>
                            <IconPlus size={15} />
                            Add Line Item
                        </Button>
                        <span className={styles.linesTotal}>
                            <span className="font-mono">{completeRows.length}</span> lines ·{' '}
                            <span className="font-mono">{formatInteger(totalUnits)}</span> units · Target{' '}
                            <span className="price-tag">{formatCurrency(targetTotal)}</span>
                        </span>
                    </div>
                    {submitted && errors.lines ? <p className={styles.linesError}>{errors.lines}</p> : null}
                </fieldset>

                <label className={styles.notesLabel}>
                    <span className={styles.notesText}>Notes — packaging, palletization, compliance</span>
                    <textarea
                        className={styles.notesArea}
                        rows={3}
                        placeholder="e.g. ISPM-15 pallets, max 40 boxes per pallet, mill certs with ASN…"
                        value={notes}
                        onChange={(event) => setNotes(event.target.value)}
                    />
                </label>

                <footer className={styles.actions}>
                    <Button type="button" variant="ghost" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button type="submit">
                        <IconSend size={16} />
                        Submit RFQ to Supplier
                    </Button>
                </footer>
            </form>
        </DialogContent>
    );
};

const CreateRfqDialog = ({ open, onClose, onCreate }: CreateRfqDialogProps) => (
    <Dialog open={open} onOpenChange={(next) => { if (!next) onClose(); }}>
        {open ? <CreateRfqForm onClose={onClose} onCreate={onCreate} /> : null}
    </Dialog>
);

export default CreateRfqDialog;