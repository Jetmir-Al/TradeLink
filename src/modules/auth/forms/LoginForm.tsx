import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import type { ChangeEvent, FormEvent } from 'react';
import Button from '../../../components/ui/Button/Button';
import CheckboxField from '../../../components/ui/CheckboxField/CheckboxField';
import FormBanner from '../components/FormBanner';
import ForgotPasswordPopover from '../components/ForgotPasswordPopover';
import PasswordField from '../components/PasswordField';
import TextField from '../../../components/ui/TextField/TextField';
import type { FieldErrors, LoginValues } from '../utils/authValidation';
import { hasErrors, validateLogin } from '../utils/authValidation';
import styles from './styles/LoginForm.module.css';

export type LoginFormProps = {
    defaultEmail?: string;
};

type SubmitState = 'idle' | 'checking' | 'verified';

const LoginForm = ({ defaultEmail = '' }: LoginFormProps) => {
    const [values, setValues] = useState<LoginValues>({
        email: defaultEmail,
        password: '',
        rememberWorkstation: true
    });
    const [errors, setErrors] = useState<FieldErrors<keyof LoginValues>>({});
    const [submitState, setSubmitState] = useState<SubmitState>('idle');
    const timerRef = useRef<number | undefined>(undefined);

    useEffect(() => () => window.clearTimeout(timerRef.current), []);

    const handleEmail = (event: ChangeEvent<HTMLInputElement>) => {
        setValues((current) => ({ ...current, email: event.target.value }));
        setErrors((current) => ({ ...current, email: undefined }));
        setSubmitState('idle');
    };

    const handlePassword = (event: ChangeEvent<HTMLInputElement>) => {
        setValues((current) => ({ ...current, password: event.target.value }));
        setErrors((current) => ({ ...current, password: undefined }));
        setSubmitState('idle');
    };

    const handleRemember = (event: ChangeEvent<HTMLInputElement>) => {
        setValues((current) => ({ ...current, rememberWorkstation: event.target.checked }));
        setSubmitState('idle');
    };

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget;
        const nextErrors = validateLogin(values);
        if (hasErrors(nextErrors)) {
            // noValidate skips the browser's own focus jump, so move focus to the first invalid field.
            flushSync(() => setErrors(nextErrors));
            const firstKey = Object.keys(nextErrors)[0];
            form.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
            return;
        }

        setErrors({});
        setSubmitState('checking');
        window.clearTimeout(timerRef.current);
        timerRef.current = window.setTimeout(() => setSubmitState('verified'), 900);
    };

    return (
        <div className={styles.wrapper}>
            {submitState === 'verified' ? (
                <FormBanner variant="success" title="Credentials accepted">
                    Workspace session would now start for{' '}
                    <strong className={styles.strong}>{values.email}</strong>
                    {values.rememberWorkstation
                        ? ' on this trusted workstation (session persists until explicit sign-out).'
                        : ' with a tab-scoped session that ends when the browser closes.'}
                </FormBanner>
            ) : null}

            <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <TextField
                    label="Work email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="username"
                    spellCheck={false}
                    enterKeyHint="next"
                    placeholder="name@company.com"
                    value={values.email}
                    error={errors.email}
                    required
                    onChange={handleEmail}
                />

                <PasswordField
                    label="Password"
                    name="password"
                    autoComplete="current-password"
                    enterKeyHint="done"
                    placeholder="Enter your password"
                    value={values.password}
                    error={errors.password}
                    required
                    hint="Access revoked or left the company? Ask your procurement admin to restore your seat."
                    onChange={handlePassword}
                />

                <div className={styles.optionsRow}>
                    <CheckboxField
                        className={styles.remember}
                        label="Remember this workstation"
                        description="Keeps you signed in on this trusted device for 30 days."
                        checked={values.rememberWorkstation}
                        onChange={handleRemember}
                    />
                    <ForgotPasswordPopover initialEmail={values.email} />
                </div>

                <div className={styles.actions}>
                    <Button
                        type="submit"
                        size="lg"
                        fullWidth
                        loading={submitState === 'checking'}
                        loadingLabel="Verifying credentials"
                    >
                        Sign in to workspace
                    </Button>
                    <p className={styles.note}>
                        Access is organization-scoped. Every sign-in is written to your entity&apos;s audit trail.
                    </p>
                </div>
            </form>
        </div>
    );
};

export default LoginForm;
