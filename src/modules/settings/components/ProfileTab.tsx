import { useState } from 'react';
import type { FormEvent } from 'react';
import Button from '../../../components/ui/Button/Button';
import SelectField from '../../../components/ui/SelectField/SelectField';
import TextField from '../../../components/ui/TextField/TextField';
import { useToast } from '../../../components/ui/Toast/toastContext';
import { Check as IconCheck } from 'lucide-react';
import { ORG_PROFILE } from '../../../data/organization';
import type { OrgCurrency, OrgProfile } from '../../../data/organization';
import styles from './styles/ProfileTab.module.css';

const CURRENCY_OPTIONS = [
    { value: 'USD', label: 'USD · US Dollar' },
    { value: 'EUR', label: 'EUR · Euro' }
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ProfileTab = () => {
    const { notify } = useToast();
    const [saved, setSaved] = useState<OrgProfile>(ORG_PROFILE);
    const [draft, setDraft] = useState<OrgProfile>(ORG_PROFILE);
    const [touched, setTouched] = useState<ReadonlySet<string>>(new Set());
    const [submitted, setSubmitted] = useState(false);

    const errors = {
        legalName: draft.legalName.trim() === '' ? 'Legal entity name is required.' : '',
        taxId: draft.taxId.trim() === '' ? 'Tax/VAT registration number is required.' : '',
        billingEmail: !EMAIL_PATTERN.test(draft.billingEmail.trim()) ? 'Enter a valid billing email.' : ''
    };

    const showError = (field: keyof typeof errors) =>
        (submitted || touched.has(field)) && errors[field] ? errors[field] : undefined;

    const markTouched = (field: string) => setTouched((current) => new Set(current).add(field));

    const patch = (changes: Partial<OrgProfile>) => setDraft((current) => ({ ...current, ...changes }));

    const dirty =
        draft.legalName !== saved.legalName ||
        draft.taxId !== saved.taxId ||
        draft.billingEmail !== saved.billingEmail ||
        draft.currency !== saved.currency ||
        draft.address !== saved.address;

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        setSubmitted(true);
        if (errors.legalName || errors.taxId || errors.billingEmail) return;
        const next = {
            ...draft,
            legalName: draft.legalName.trim(),
            taxId: draft.taxId.trim(),
            billingEmail: draft.billingEmail.trim()
        };
        setSaved(next);
        setDraft(next);
        setSubmitted(false);
        setTouched(new Set());
        notify({
            title: 'Company profile saved',
            description: `Billing entity ${next.legalName} · ${next.currency} settlement currency.`,
            tone: 'success'
        });
    };

    return (
        <form className={styles.card} onSubmit={handleSubmit} noValidate aria-label="Company profile">
            <header className={styles.cardHeader}>
                <h2 className={styles.cardTitle}>Company Profile</h2>
                <p className={styles.cardText}>
                    The legal entity used on purchase orders, invoices, and tax documents.
                </p>
            </header>

            <div className={styles.grid}>
                <TextField
                    label="Legal Entity Name"
                    required
                    value={draft.legalName}
                    onChange={(event) => patch({ legalName: event.target.value })}
                    onBlur={() => markTouched('legalName')}
                    error={showError('legalName')}
                />
                <TextField
                    label="Tax/VAT Registration Number"
                    required
                    mono
                    value={draft.taxId}
                    onChange={(event) => patch({ taxId: event.target.value })}
                    onBlur={() => markTouched('taxId')}
                    error={showError('taxId')}
                    hint="Printed on W-9 / VAT certificates and invoice headers."
                />
                <TextField
                    label="Primary Billing Email"
                    required
                    type="email"
                    value={draft.billingEmail}
                    onChange={(event) => patch({ billingEmail: event.target.value })}
                    onBlur={() => markTouched('billingEmail')}
                    error={showError('billingEmail')}
                />
                <SelectField
                    label="Currency"
                    options={CURRENCY_OPTIONS}
                    value={draft.currency}
                    onChange={(event) => patch({ currency: event.target.value as OrgCurrency })}
                    description="Settlement currency for new statements and credit terms."
                />
                <TextField
                    label="Registered Billing Address"
                    className={styles.wide}
                    value={draft.address}
                    onChange={(event) => patch({ address: event.target.value })}
                />
            </div>

            <footer className={styles.actions}>
                <span className={styles.dirtyNote} role="status">
                    {dirty ? 'Unsaved changes' : ''}
                </span>
                <Button type="submit" disabled={!dirty}>
                    <IconCheck size={18} />
                    Save Profile
                </Button>
            </footer>
        </form>
    );
};

export default ProfileTab;