import { useId } from 'react';
import type { ReactNode, SelectHTMLAttributes } from 'react';
import { Tooltip, TooltipContent, TooltipTrigger } from '../Tooltip/Tooltip';
import styles from '../styles/SelectField.module.css';

export type SelectOption = {
    value: string;
    label: string;
};

export type SelectFieldProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'className'> & {
    label: ReactNode;
    options: ReadonlyArray<SelectOption>;
    error?: string;
    hint?: ReactNode;
    help?: ReactNode;
    description?: ReactNode;
    placeholder?: string;
    className?: string;
};

const SelectField = ({
    label,
    options,
    error,
    hint,
    help,
    description,
    placeholder,
    className,
    id,
    required = false,
    value,
    ...selectProps
}: SelectFieldProps) => {
    const generatedId = useId();
    const selectId = id ?? generatedId;
    const describedBy = [error ? `${selectId}-error` : '', description ? `${selectId}-desc` : hint ? `${selectId}-hint` : '']
        .filter(Boolean)
        .join(' ');

    return (
        <div className={[styles.field, className || ''].filter(Boolean).join(' ')}>
            <div className={styles.labelRow}>
                <label className={styles.label} htmlFor={selectId}>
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

            <div className={[styles.control, error ? styles.controlInvalid : ''].filter(Boolean).join(' ')}>
                <select
                    id={selectId}
                    required={required}
                    value={value}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={describedBy || undefined}
                    className={styles.select}
                    {...selectProps}
                >
                    {placeholder ? (
                        <option value="" disabled>
                            {placeholder}
                        </option>
                    ) : null}
                    {options.map((option) => (
                        <option key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
                <svg className={styles.chevron} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path d="m7 10 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </div>

            {error ? (
                <p id={`${selectId}-error`} className={styles.error} role="alert">
                    {error}
                </p>
            ) : description ? (
                <p id={`${selectId}-desc`} className={styles.description}>
                    {description}
                </p>
            ) : hint ? (
                <p id={`${selectId}-hint`} className={styles.hint}>
                    {hint}
                </p>
            ) : null}
        </div>
    );
};

export default SelectField;
