import type { ReactNode } from 'react';
import styles from './styles/FormBanner.module.css';

export type FormBannerVariant = 'info' | 'warning' | 'danger' | 'success';

export type FormBannerProps = {
    variant: FormBannerVariant;
    title: ReactNode;
    children?: ReactNode;
    action?: ReactNode;
};

const GLYPHS: Record<FormBannerVariant, string> = {
    info: 'i',
    warning: '!',
    danger: '×',
    success: '✓'
};

const FormBanner = ({ variant, title, children, action }: FormBannerProps) => (
    <div className={[styles.banner, styles[variant]].join(' ')} role={variant === 'danger' ? 'alert' : 'status'}>
        <span className={styles.glyph} aria-hidden="true">
            {GLYPHS[variant]}
        </span>
        <div className={styles.body}>
            <p className={styles.title}>{title}</p>
            {children ? <p className={styles.message}>{children}</p> : null}
            {action ? <div className={styles.action}>{action}</div> : null}
        </div>
    </div>
);

export default FormBanner;
