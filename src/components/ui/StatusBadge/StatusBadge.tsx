import type { ReactNode } from 'react';
import styles from '../styles/StatusBadge.module.css';

export type BadgeTone = 'success' | 'info' | 'warning' | 'danger' | 'neutral';

export type StatusBadgeProps = {
    tone: BadgeTone;
    children: ReactNode;
    className?: string;
};

const StatusBadge = ({ tone, children, className }: StatusBadgeProps) => (
    <span className={[styles.badge, styles[tone], className || ''].filter(Boolean).join(' ')}>
        <span className={styles.dot} aria-hidden="true" />
        {children}
    </span>
);

export default StatusBadge;