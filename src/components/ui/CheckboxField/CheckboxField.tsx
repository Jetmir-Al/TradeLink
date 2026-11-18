import { useId } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import styles from '../styles/CheckboxField.module.css';

export type CheckboxFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'className'> & {
    label: ReactNode;
    description?: ReactNode;
    error?: string;
    className?: string;
};

const CheckboxField = ({ label, description, error, id, className, required = false, ...inputProps }: CheckboxFieldProps) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const describedBy = error ? `${inputId}-error` : description ? `${inputId}-desc` : undefined;

    return (
        <div className={[styles.wrapper, className || ''].filter(Boolean).join(' ')}>
            <div className={[styles.row, error ? styles.rowInvalid : ''].filter(Boolean).join(' ')}>
                <input
                    id={inputId}
                    type="checkbox"
                    required={required}
                    className={styles.checkbox}
                    aria-invalid={error ? 'true' : 'false'}
                    aria-describedby={describedBy}
                    {...inputProps}
                />
                <div className={styles.text}>
                    <label className={styles.label} htmlFor={inputId}>
                        {label}
                        {required ? (
                            <span className={styles.required} aria-hidden="true">
                                *
                            </span>
                        ) : null}
                    </label>
                    {description ? (
                        <p id={`${inputId}-desc`} className={styles.description}>
                            {description}
                        </p>
                    ) : null}
                </div>
            </div>
            {error ? (
                <p id={`${inputId}-error`} className={styles.error} role="alert">
                    {error}
                </p>
            ) : null}
        </div>
    );
};

export default CheckboxField;
