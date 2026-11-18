import { useId } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { Tooltip, TooltipContent, TooltipTrigger } from '../Tooltip/Tooltip';
import styles from '../styles/TextField.module.css';

export type TextFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> & {
    label: ReactNode;
    error?: string;
    hint?: ReactNode;
    help?: ReactNode;
    trailing?: ReactNode;
    mono?: boolean;
    className?: string;
};

const TextField = ({
    label,
    error,
    hint,
    help,
    trailing,
    mono = false,
    className,
    id,
    required = false,
    ...inputProps
}: TextFieldProps) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const describedBy = [error ? `${inputId}-error` : '', hint ? `${inputId}-hint` : '']
        .filter(Boolean)
        .join(' ');

    return (
        <div className={[styles.field, className || ''].filter(Boolean).join(' ')}>
            <div className={styles.labelRow}>
                <label className={styles.label} htmlFor={inputId}>
                    {label}
                    {required ? (
                        <span className={styles.required} aria-hidden="true">
                            *
                        </span>
                    ) : null}
                </label>
                {help ? (
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <button type="button" className={styles.helpButton} aria-label="Field guidance">
                                i
                            </button>
                        </TooltipTrigger>
                        <TooltipContent side="top" className={styles.helpContent}>
                            {help}
                        </TooltipContent>
                    </Tooltip>
                ) : null}
            </div>

            <div className={[styles.control, error ? styles.controlInvalid : '', trailing ? '' : styles.controlSolo].filter(Boolean).join(' ')}>
                <input
                    id={inputId}
                    required={required}
                    aria-invalid={error ? 'true' : 'false'}
                    aria-describedby={describedBy || undefined}
                    className={[styles.input, mono ? styles.mono : ''].filter(Boolean).join(' ')}
                    {...inputProps}
                />
                {trailing}
            </div>

            {error ? (
                <p id={`${inputId}-error`} className={styles.error} role="alert">
                    {error}
                </p>
            ) : hint ? (
                <p id={`${inputId}-hint`} className={styles.hint}>
                    {hint}
                </p>
            ) : null}
        </div>
    );
};

export default TextField;
