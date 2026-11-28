import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { Check as IconCheck, Minus as IconMinus, Plus as IconPlus } from 'lucide-react';
import { useToast } from '../../../components/ui/Toast/toastContext';
import { pluralUnit } from '../../../data/catalog';
import type { CatalogSku } from '../../../data/catalog';
import { appendToDraft } from '../../quick-order/utils/orderDraft';
import styles from './styles/QuickAddControl.module.css';

type QuickAddControlProps = {
    sku: CatalogSku;
    fullWidth?: boolean;
};

const QuickAddControl = ({ sku, fullWidth = false }: QuickAddControlProps) => {
    const navigate = useNavigate();
    const { notify } = useToast();
    const [qty, setQty] = useState(sku.moq);
    const [added, setAdded] = useState(false);
    const timerRef = useRef<number | undefined>(undefined);

    useEffect(() => () => window.clearTimeout(timerRef.current), []);

    const clamp = (value: number): number =>
        Number.isFinite(value) ? Math.max(sku.moq, Math.round(value)) : sku.moq;

    const handleAdd = () => {
        appendToDraft({ sku: sku.sku, qty });
        setAdded(true);
        window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => setAdded(false), 1800);
        notify({
            title: `${sku.sku} added to draft order`,
            description: `${qty} ${pluralUnit(sku.unitLabel, qty)} · ${sku.name}`,
            tone: 'success',
            action: { label: 'Open matrix', onAction: () => navigate('/quick-order') }
        });
    };

    return (
        <div className={[styles.control, fullWidth ? styles.fullWidth : ''].filter(Boolean).join(' ')}>
            <div className={styles.stepper} role="group" aria-label={`Quantity for ${sku.sku}`}>
                <button
                    type="button"
                    className={styles.stepButton}
                    aria-label={`Decrease quantity for ${sku.sku}`}
                    disabled={qty <= sku.moq}
                    onClick={() => setQty((current) => clamp(current - 1))}
                >
                    <IconMinus size={14} />
                </button>
                <input
                    type="number"
                    className={`${styles.qtyInput} matrix-input`}
                    inputMode="numeric"
                    min={sku.moq}
                    step={1}
                    value={qty}
                    aria-label={`Quantity for ${sku.sku}, minimum ${sku.moq}`}
                    onChange={(event) => setQty(event.target.valueAsNumber)}
                    onBlur={() => setQty((current) => clamp(current))}
                />
                <button
                    type="button"
                    className={styles.stepButton}
                    aria-label={`Increase quantity for ${sku.sku}`}
                    onClick={() => setQty((current) => clamp(current + 1))}
                >
                    <IconPlus size={14} />
                </button>
            </div>
            <button
                type="button"
                className={[styles.addButton, added ? styles.addedState : ''].filter(Boolean).join(' ')}
                onClick={handleAdd}
                disabled={!Number.isFinite(qty) || qty < sku.moq}
            >
                {added ? <IconCheck size={16} /> : <IconPlus size={16} />}
                {added ? 'Added' : 'Add to Order'}
            </button>
        </div>
    );
};

export default QuickAddControl;