import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowLeftRight as IconCounter } from 'lucide-react';
import Button from '../../../components/ui/Button/Button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../../../components/ui/Dialog/Dialog';
import type { Rfq } from '../../../data/rfq';
import { formatCurrency } from '../../../utils/format';
import styles from './styles/CounterOfferDialog.module.css';

export type CounterOfferDraft = {
    prices: Array<{ sku: string; targetPrice: number }>;
    note: string;
};

type CounterOfferDialogProps = {
    rfq: Rfq | null;
    onClose: () => void;
    onSubmit: (rfq: Rfq, draft: CounterOfferDraft) => void;
};

const CounterForm = ({ rfq, onClose, onSubmit }: Omit<CounterOfferDialogProps, 'rfq'> & { rfq: Rfq }) => {
    const [prices, setPrices] = useState<Record<string, string>>(() =>
        Object.fromEntries(rfq.lines.map((line) => [line.sku, String(line.targetPrice)]))
    );
    const [note, setNote] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const invalid = rfq.lines.some((line) => !(Number(prices[line.sku]) > 0));
    const newTotal = rfq.lines.reduce((sum, line) => sum + line.qty * (Number(prices[line.sku]) || 0), 0);

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        setSubmitted(true);
        if (invalid) return;
        onSubmit(rfq, {
            prices: rfq.lines.map((line) => ({ sku: line.sku, targetPrice: Number(prices[line.sku]) })),
            note: note.trim()
        });
    };

    return (
        <DialogContent className={styles.sheet}>
            <DialogTitle>
                Counter-Offer · <span className="order-number">{rfq.id}</span>
            </DialogTitle>
            <DialogDescription>
                Send revised target pricing back to {rfq.supplier}. The RFQ returns to Awaiting Supplier until they
                respond with a new quote.
            </DialogDescription>

            <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <div className={styles.lines}>
                    {rfq.lines.map((line) => (
                        <div key={line.sku} className={styles.line}>
                            <div className={styles.lineInfo}>
                                <span className="sku-code">{line.sku}</span>
                                <span className={styles.lineName}>{line.description}</span>
                                <span className={styles.lineMeta}>
                                    Qty <span className="font-mono">{line.qty}</span>
                                    {line.quotedPrice !== undefined ? (
                                        <>
                                            {' '}· Supplier quoted <span className="font-mono">{formatCurrency(line.quotedPrice)}</span>
                                        </>
                                    ) : null}
                                </span>
                            </div>
                            <label className={styles.priceField}>
                                <span className={styles.priceLabel}>New Target</span>
                                <input
                                    className={styles.priceInput}
                                    type="number"
                                    min={0}
                                    step="0.01"
                                    inputMode="decimal"
                                    value={prices[line.sku] ?? ''}
                                    onChange={(event) =>
                                        setPrices((current) => ({ ...current, [line.sku]: event.target.value }))
                                    }
                                    aria-label={`New target unit price for ${line.sku}`}
                                />
                            </label>
                        </div>
                    ))}
                </div>
                {submitted && invalid ? (
                    <p className={styles.error}>Every line needs a target price greater than zero.</p>
                ) : null}

                <label className={styles.noteLabel}>
                    <span className={styles.noteText}>Message to supplier (optional)</span>
                    <textarea
                        className={styles.noteArea}
                        rows={3}
                        placeholder="e.g. Meet us at $39.50 on 6204-2RS and we can commit the full 460 units this quarter…"
                        value={note}
                        onChange={(event) => setNote(event.target.value)}
                    />
                </label>

                <p className={styles.total}>
                    Revised target total: <span className="price-tag">{formatCurrency(newTotal)}</span>
                </p>

                <footer className={styles.actions}>
                    <Button type="button" variant="ghost" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button type="submit">
                        <IconCounter size={16} />
                        Send Counter-Offer
                    </Button>
                </footer>
            </form>
        </DialogContent>
    );
};

const CounterOfferDialog = ({ rfq, onClose, onSubmit }: CounterOfferDialogProps) => (
    <Dialog open={rfq !== null} onOpenChange={(next) => { if (!next) onClose(); }}>
        {rfq ? (
            <CounterForm key={`${rfq.id}-${rfq.counterCount ?? 0}`} rfq={rfq} onClose={onClose} onSubmit={onSubmit} />
        ) : null}
    </Dialog>
);

export default CounterOfferDialog;