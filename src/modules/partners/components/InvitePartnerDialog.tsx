import { useState } from 'react';
import type { FormEvent } from 'react';
import Button from '../../../components/ui/Button/Button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle
} from '../../../components/ui/Dialog/Dialog';
import TextField from '../../../components/ui/TextField/TextField';
import SelectField from '../../../components/ui/SelectField/SelectField';
import { Plus as IconPlus } from 'lucide-react';
import type { PaymentTerms } from '../../../data/partners';
import styles from './styles/InvitePartnerDialog.module.css';

export type InvitePartnerDraft = {
    name: string;
    email: string;
    taxId: string;
    terms: PaymentTerms;
};

type InvitePartnerDialogProps = {
    open: boolean;
    onClose: () => void;
    onCreate: (draft: InvitePartnerDraft) => void;
};

const TERMS_OPTIONS = [
    { value: 'Net 30', label: 'Net 30' },
    { value: 'Net 60', label: 'Net 60' },
    { value: 'Prepaid', label: 'Prepaid' }
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const InviteForm = ({ onClose, onCreate }: Omit<InvitePartnerDialogProps, 'open'>) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [taxId, setTaxId] = useState('');
    const [terms, setTerms] = useState<PaymentTerms>('Net 30');
    const [touched, setTouched] = useState<ReadonlySet<string>>(new Set());
    const [submitted, setSubmitted] = useState(false);

    const errors = {
        name: name.trim() === '' ? 'Company name is required.' : '',
        email: !EMAIL_PATTERN.test(email.trim()) ? 'Enter a valid contact email.' : '',
        taxId: taxId.trim() === '' ? 'Tax/VAT ID is required.' : ''
    };

    const showError = (field: keyof typeof errors) =>
        (submitted || touched.has(field)) && errors[field] ? errors[field] : undefined;

    const markTouched = (field: string) =>
        setTouched((current) => new Set(current).add(field));

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        setSubmitted(true);
        if (errors.name || errors.email || errors.taxId) return;
        onCreate({ name: name.trim(), email: email.trim(), taxId: taxId.trim(), terms });
    };

    return (
        <DialogContent className={styles.sheet}>
            <DialogTitle>Invite Trading Partner</DialogTitle>
            <DialogDescription>
                Send an onboarding invitation. The partner starts in Pending Review until documents are verified.
            </DialogDescription>

            <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <TextField
                    label="Company Name"
                    required
                    placeholder="e.g. Nordic Industrial Fasteners AB"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    onBlur={() => markTouched('name')}
                    error={showError('name')}
                    autoFocus
                />
                <TextField
                    label="Contact Email"
                    required
                    type="email"
                    placeholder="ap@partner-company.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    onBlur={() => markTouched('email')}
                    error={showError('email')}
                />
                <TextField
                    label="Tax/VAT ID"
                    required
                    mono
                    placeholder="US EIN 00-0000000 or SE VAT SE000000000001"
                    value={taxId}
                    onChange={(event) => setTaxId(event.target.value)}
                    onBlur={() => markTouched('taxId')}
                    error={showError('taxId')}
                    hint="Used for W-9 / VAT certificate matching during verification."
                />
                <SelectField
                    label="Default Terms"
                    options={TERMS_OPTIONS}
                    value={terms}
                    onChange={(event) => setTerms(event.target.value as PaymentTerms)}
                />

                <footer className={styles.actions}>
                    <Button type="button" variant="ghost" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button type="submit">
                        <IconPlus size={18} />
                        Send Invitation
                    </Button>
                </footer>
            </form>
        </DialogContent>
    );
};

const InvitePartnerDialog = ({ open, onClose, onCreate }: InvitePartnerDialogProps) => (
    <Dialog open={open} onOpenChange={(next) => { if (!next) onClose(); }}>
        {open ? <InviteForm onClose={onClose} onCreate={onCreate} /> : null}
    </Dialog>
);

export default InvitePartnerDialog;