import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Slot } from '../Slot/Slot';
import styles from '../styles/Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant;
    size?: ButtonSize;
    fullWidth?: boolean;
    loading?: boolean;
    loadingLabel?: ReactNode;
    asChild?: boolean;
};

const Button = ({
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    loading = false,
    loadingLabel,
    asChild = false,
    className,
    children,
    disabled,
    ...props
}: ButtonProps) => {
    const Comp = asChild ? Slot : 'button';
    const classes = [
        styles.button,
        styles[variant],
        styles[size],
        fullWidth ? styles.fullWidth : '',
        loading ? styles.loading : '',
        className || ''
    ]
        .filter(Boolean)
        .join(' ');

    if (asChild) {
        return (
            <Comp className={classes} {...props}>
                {children}
            </Comp>
        );
    }

    return (
        <Comp className={classes} disabled={disabled || loading} aria-busy={loading || undefined} {...props}>
            {loading ? (
                <>
                    <span className={styles.spinner} aria-hidden="true" />
                    {loadingLabel ?? children}
                </>
            ) : (
                children
            )}
        </Comp>
    );
};

export default Button;
