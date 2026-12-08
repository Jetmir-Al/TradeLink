import { useState } from 'react';
import type { FormEvent } from 'react';
import Button from '../../../components/ui/Button/Button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle
} from '../../../components/ui/Dialog/Dialog';
import SelectField from '../../../components/ui/SelectField/SelectField';
import TextField from '../../../components/ui/TextField/TextField';
import { Check as IconCheck } from 'lucide-react';
import { PAYMENT_TERMS_OPTIONS } from '../../../data/partners';
import type { PaymentTerms, TradingPartner } from '../../../data/partners';
import styles from './styles/EditTermsDialog.module.css';

export type TermsUpdate = {
    terms: PaymentTerms;
    minOrderValue: number;
};

type EditTermsDialogProps = {
    partner: TradingPartner | null;
    onClose: () => void;
    onSave: (partner: TradingPartner, update: TermsUpdate) => void;
};

const TermsForm = ({ partner, onClose, onSave }: { partner: TradingPartner } & Omit<EditTermsDialogProps, 'partner'>) => {
    const [terms, setTerms] = useState<PaymentTerms>(partner.terms);
    const [minOrder, setMinOrder] = useState(String(partner.minOrderValue));
    const [submitted, setSubmitted] = useState(false);

    const parsed = Number(minOrder);
    const minOrderError =
        minOrder.trim() === '' || !Number.isFinite(parsed) || parsed < 0
            ? 'Enter a valid amount (0 or more).'
            : '';

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        setSubmitted(true);
        if (minOrderError) return;
        onSave(partner, { terms, minOrderValue: Math.round(parsed * 100) / 100 });
    };

    return (
        <DialogContent className={styles.sheet}>
            <DialogTitle>Edit Contract Terms</DialogTitle>
            <DialogDescription>
                {partner.name} · changes apply to new purchase orders immediately.
            </DialogDescription>

            <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <SelectField
                    label="Payment Terms"
                    options={PAYMENT_TERMS_OPTIONS}
                    value={terms}
                    onChange={(event) => setTerms(event.target.value as PaymentTerms)}
                />
                <TextField
                    label="Minimum Order Value (USD)"
                    mono
                    inputMode="decimal"
                    value={minOrder}
                    onChange={(event) => setMinOrder(event.target.value)}
                    error={submitted && minOrderError ? minOrderError : undefined}
                    hint="Orders below this threshold require account-manager approval."
                />

                <footer className={styles.actions}>
                    <Button type="button" variant="ghost" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button type="submit">
                        <IconCheck size={18} />
                        Save Terms
                    </Button>
                </footer>
            </form>
        </DialogContent>
    );
};

const EditTermsDialog = ({ partner, onClose, onSave }: EditTermsDialogProps) => (
    <Dialog open={partner !== null} onOpenChange={(open) => { if (!open) onClose(); }}>
        {partner ? <TermsForm key={partner.id} partner={partner} onClose={onClose} onSave={onSave} /> : null}
    </Dialog>
);

export default EditTermsDialog;