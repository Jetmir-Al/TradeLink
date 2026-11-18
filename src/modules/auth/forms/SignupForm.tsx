import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import type { ChangeEvent, FormEvent } from 'react';
import Button from '../../../components/ui/Button/Button';
import AuthTabs from '../components/AuthTabs';
import type { AuthTabItem } from '../components/AuthTabs';
import CheckboxField from '../../../components/ui/CheckboxField/CheckboxField';
import FormBanner from '../components/FormBanner';
import PasswordField from '../components/PasswordField';
import PasswordStrength from '../components/PasswordStrength';
import SelectField from '../../../components/ui/SelectField/SelectField';
import TextField from '../../../components/ui/TextField/TextField';
import type { BusinessRole, FieldErrors, SignupValues } from '../utils/authValidation';
import { BUSINESS_ROLES, hasErrors, normalizeTaxId, validateSignup } from '../utils/authValidation';
import styles from './styles/SignupForm.module.css';

export type SignupFormProps = {
    onRegistered?: (values: SignupValues) => void;
};

type TabId = 'entity' | 'representative';

const ENTITY_KEYS = ['companyName', 'taxId', 'businessRole'] as const;
const REPRESENTATIVE_KEYS = ['fullName', 'email', 'password', 'confirmPassword', 'acceptTerms'] as const;

const ROLE_OPTIONS = BUSINESS_ROLES.map((role) => ({ value: role.value, label: role.label }));

const INITIAL_VALUES: SignupValues = {
    companyName: '',
    taxId: '',
    businessRole: '',
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    acceptTerms: false
};

const SignupForm = ({ onRegistered }: SignupFormProps) => {
    const [values, setValues] = useState<SignupValues>(INITIAL_VALUES);
    const [errors, setErrors] = useState<FieldErrors<keyof SignupValues>>({});
    const [activeTab, setActiveTab] = useState<TabId>('entity');
    const [representativeUnlocked, setRepresentativeUnlocked] = useState(false);
    const [notice, setNotice] = useState<string | undefined>(undefined);
    const [submitting, setSubmitting] = useState(false);
    const timerRef = useRef<number | undefined>(undefined);
    const advancedRef = useRef(false);

    useEffect(() => () => window.clearTimeout(timerRef.current), []);

    const liveErrors = validateSignup(values);
    const entityComplete = ENTITY_KEYS.every((key) => !liveErrors[key]);
    const representativeComplete = REPRESENTATIVE_KEYS.every((key) => !liveErrors[key]);

    useEffect(() => {
        if (!entityComplete || advancedRef.current) return;
        advancedRef.current = true;
        setRepresentativeUnlocked(true);
        setActiveTab('representative');
    }, [entityComplete]);

    const patch = (next: Partial<SignupValues>) => {
        setValues((current) => ({ ...current, ...next }));
        setErrors((current) => {
            const cleared = { ...current };
            (Object.keys(next) as Array<keyof SignupValues>).forEach((key) => {
                delete cleared[key];
            });
            return cleared;
        });
        setNotice(undefined);
    };

    const changeTab = (id: TabId) => {
        setActiveTab(id);
        setNotice(undefined);
    };

    const focusFirstInvalid = (form: HTMLFormElement, errs: FieldErrors<keyof SignupValues>) => {
        const firstKey = Object.keys(errs)[0];
        if (firstKey) form.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget;
        const nextErrors = validateSignup(values);

        if (activeTab === 'entity') {
            const entityErrors: FieldErrors<keyof SignupValues> = {};
            ENTITY_KEYS.forEach((key) => {
                if (nextErrors[key]) entityErrors[key] = nextErrors[key];
            });
            if (hasErrors(entityErrors)) {
                flushSync(() => setErrors(entityErrors));
                focusFirstInvalid(form, entityErrors);
                return;
            }
            setErrors({});
            setRepresentativeUnlocked(true);
            changeTab('representative');
            return;
        }

        if (hasErrors(nextErrors)) {
            const entityInvalid = ENTITY_KEYS.some((key) => nextErrors[key]);
            // Commit errors and any tab switch before focusing, so the target field is mounted.
            flushSync(() => {
                setErrors(nextErrors);
                if (entityInvalid) {
                    setActiveTab('entity');
                    setNotice('Some business entity details are no longer valid. Fix the highlighted fields to continue.');
                }
            });
            focusFirstInvalid(form, nextErrors);
            return;
        }

        setErrors({});
        setSubmitting(true);
        window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => {
            onRegistered?.(values);
            setSubmitting(false);
        }, 900);
    };

    const handleTaxIdBlur = (event: ChangeEvent<HTMLInputElement>) => {
        patch({ taxId: normalizeTaxId(event.target.value) });
    };

    const roleDescription = BUSINESS_ROLES.find((role) => role.value === values.businessRole)?.description;
    const passwordsMatch = values.confirmPassword.length > 0 && values.confirmPassword === values.password;

    const tabs: Array<AuthTabItem<TabId>> = [
        {
            id: 'entity',
            step: '01',
            label: 'Business entity',
            hint: 'Company, VAT number and role',
            completed: entityComplete,
            locked: false
        },
        {
            id: 'representative',
            step: '02',
            label: 'Authorized representative',
            hint: 'Login credentials and consent',
            completed: representativeComplete,
            locked: !representativeUnlocked
        }
    ];

    const entityPanel = (
        <>
            <div className={styles.fields}>
                <TextField
                    label="Registered company name"
                    name="companyName"
                    autoComplete="organization"
                    enterKeyHint="next"
                    placeholder="Northwind Wholesale B.V."
                    value={values.companyName}
                    error={errors.companyName}
                    required
                    help="Use the legal entity name on your VAT registration, not a trading name."
                    onChange={(event) => patch({ companyName: event.target.value })}
                />

                <TextField
                    label="Tax ID / VAT registration"
                    name="taxId"
                    mono
                    spellCheck={false}
                    autoCorrect="off"
                    autoCapitalize="characters"
                    enterKeyHint="next"
                    placeholder="NL00210957999B01"
                    value={values.taxId}
                    error={errors.taxId}
                    required
                    hint="2-letter country prefix plus 5-14 characters. Hyphens and spaces are removed automatically."
                    onChange={(event) => patch({ taxId: event.target.value.toUpperCase() })}
                    onBlur={handleTaxIdBlur}
                />

                <SelectField
                    label="Business role"
                    name="businessRole"
                    placeholder="Select your organization type"
                    options={ROLE_OPTIONS}
                    value={values.businessRole}
                    error={errors.businessRole}
                    required
                    description={roleDescription}
                    help="Buyers raise orders, suppliers fulfil them and procurement admins manage both sides of the workspace."
                    onChange={(event) => patch({ businessRole: event.target.value as BusinessRole })}
                />

                {values.businessRole === 'supplier' ? (
                    <FormBanner variant="info" title="Supplier onboarding review">
                        Distributors are matched against existing catalogue records, and payment terms start on prepay until
                        two order cycles clear.
                    </FormBanner>
                ) : null}
            </div>

            <div className={styles.actions}>
                <Button type="submit" size="lg" fullWidth>
                    Continue to representative
                </Button>
                <p className={styles.note}>The entity you register here owns every order, term and credit limit.</p>
            </div>
        </>
    );

    const representativePanel = (
        <>
            <div className={styles.fields}>
                <TextField
                    label="Full name"
                    name="fullName"
                    autoComplete="name"
                    enterKeyHint="next"
                    placeholder="Ana Kovač"
                    value={values.fullName}
                    error={errors.fullName}
                    required
                    onChange={(event) => patch({ fullName: event.target.value })}
                />

                <TextField
                    label="Work email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="username"
                    spellCheck={false}
                    enterKeyHint="next"
                    placeholder="ana@northwind.eu"
                    value={values.email}
                    error={errors.email}
                    required
                    help="Verification links and purchase-order notices are delivered here."
                    onChange={(event) => patch({ email: event.target.value })}
                />

                <div className={styles.passwordBlock}>
                    <PasswordField
                        label="Password"
                        name="password"
                        autoComplete="new-password"
                        enterKeyHint="next"
                        placeholder="Create a corporate password"
                        value={values.password}
                        error={errors.password}
                        required
                        onChange={(event) => patch({ password: event.target.value })}
                    />
                    <PasswordStrength value={values.password} />
                </div>

                <PasswordField
                    label="Confirm password"
                    name="confirmPassword"
                    autoComplete="new-password"
                    enterKeyHint="done"
                    placeholder="Repeat password"
                    value={values.confirmPassword}
                    error={errors.confirmPassword}
                    required
                    hint={passwordsMatch ? 'Passwords match.' : undefined}
                    onChange={(event) => patch({ confirmPassword: event.target.value })}
                />

                <CheckboxField
                    label="I accept the trade terms and data processing agreement"
                    description="I confirm I can bind the organization above to wholesale purchase and supply terms."
                    name="acceptTerms"
                    checked={values.acceptTerms}
                    error={errors.acceptTerms}
                    onChange={(event) => patch({ acceptTerms: event.target.checked })}
                />
            </div>

            <div className={styles.actions}>
                <div className={styles.actionsRow}>
                    <Button type="button" variant="secondary" size="lg" onClick={() => changeTab('entity')}>
                        Back
                    </Button>
                    <Button
                        type="submit"
                        size="lg"
                        loading={submitting}
                        loadingLabel="Submitting registration"
                        className={styles.primaryAction}
                    >
                        Create organization account
                    </Button>
                </div>
                <p className={styles.note}>
                    Registration is reviewed before the workspace opens. No data leaves this static build.
                </p>
            </div>
        </>
    );

    return (
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
            {notice ? (
                <FormBanner variant="danger" title="Check the previous step">
                    {notice}
                </FormBanner>
            ) : null}

            <AuthTabs tabs={tabs} activeId={activeTab} onChange={changeTab}>
                {(tabId) => (tabId === 'entity' ? entityPanel : representativePanel)}
            </AuthTabs>
        </form>
    );
};

export default SignupForm;
