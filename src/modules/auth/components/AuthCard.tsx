import { useId } from 'react';
import type { ReactNode } from 'react';
import styles from './styles/AuthCard.module.css';

export type AuthCardProps = {
    eyebrow?: ReactNode;
    title: ReactNode;
    subtitle?: ReactNode;
    children: ReactNode;
    footer?: ReactNode;
};

const AuthCard = ({ eyebrow, title, subtitle, children, footer }: AuthCardProps) => {
    const titleId = useId();

    return (
        <section className={styles.card} aria-labelledby={titleId}>
            <header className={styles.header}>
                {eyebrow ? <p className={styles.eyebrow}>{eyebrow}</p> : null}
                <h1 id={titleId} className={styles.title}>
                    {title}
                </h1>
                {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
            </header>

            <div className={styles.body}>{children}</div>

            {footer ? <footer className={styles.footer}>{footer}</footer> : null}
        </section>
    );
};

export default AuthCard;
