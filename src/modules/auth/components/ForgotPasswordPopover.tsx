import { useState } from 'react';
import type { FormEvent } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '../../../components/ui/Popover/Popover';
import Button from '../../../components/ui/Button/Button';
import TextField from '../../../components/ui/TextField/TextField';
import { emailDomainError } from '../utils/authValidation';
import styles from './styles/ForgotPasswordPopover.module.css';

export type ForgotPasswordPopoverProps = {
    initialEmail?: string;
};

const ForgotPasswordPopover = ({ initialEmail = '' }: ForgotPasswordPopoverProps) => {
    const [open, setOpen] = useState(false);
    const [email, setEmail] = useState(initialEmail);
    const [error, setError] = useState<string | undefined>(undefined);
    const [sentTo, setSentTo] = useState<string | undefined>(undefined);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const nextError = emailDomainError(email);
        setError(nextError);
        if (nextError) return;
        setSentTo(email.trim());
    };

    const handleOpenChange = (nextOpen: boolean) => {
        setOpen(nextOpen);
        if (!nextOpen) {
            setSentTo(undefined);
            setError(undefined);
        }
    };

    return (
        <Popover open={open} onOpenChange={handleOpenChange}>
            <PopoverTrigger asChild>
                <Button variant="ghost" size="sm" className={styles.trigger}>
                    Forgot password?
                </Button>
            </PopoverTrigger>
            <PopoverContent className={styles.content} align="end" aria-describedby={undefined}>
                <p className={styles.heading}>Reset your work password</p>

                {sentTo ? (
                    <div className={styles.sent}>
                        <p className={styles.sentTitle}>Reset link queued</p>
                        <p className={styles.sentBody}>
                            In production this hits your procurement admin&apos;s configured identity provider. Nothing was
                            sent &mdash; <span className={styles.mono}>{sentTo}</span>
                        </p>
                        <Button size="sm" variant="secondary" onClick={() => handleOpenChange(false)}>
                            Back to sign in
                        </Button>
                    </div>
                ) : (
                    <>
                        <p className={styles.copy}>
                            Password resets are logged against your organization audit trail and expire after 30 minutes.
                        </p>
                        <form className={styles.form} onSubmit={handleSubmit} noValidate>
                            <TextField
                                label="Work email"
                                type="email"
                                name="reset-email"
                                autoComplete="email"
                                placeholder="name@company.com"
                                value={email}
                                error={error}
                                onChange={(event) => {
                                    setEmail(event.target.value);
                                    if (error) setError(undefined);
                                }}
                            />
                            <Button type="submit" size="sm" fullWidth>
                                Send reset link
                            </Button>
                        </form>
                    </>
                )}
            </PopoverContent>
        </Popover>
    );
};

export default ForgotPasswordPopover;
