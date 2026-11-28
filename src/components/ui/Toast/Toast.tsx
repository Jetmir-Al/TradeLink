import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { AlertTriangle as IconAlert, Check as IconCheck, Info as IconInfo, X as IconX } from 'lucide-react';
import { ToastContext } from './toastContext';
import type { ToastOptions } from './toastContext';
import styles from '../styles/Toast.module.css';

type ToastRecord = ToastOptions & { id: number };

const TONE_ICONS = {
    info: IconInfo,
    success: IconCheck,
    warning: IconAlert,
    danger: IconAlert
} as const;

const ToastItem = ({ toast, onDismiss }: { toast: ToastRecord; onDismiss: (id: number) => void }) => {
    const [paused, setPaused] = useState(false);
    const remainingRef = useRef(toast.duration ?? (toast.action ? 9000 : 6000));

    useEffect(() => {
        if (paused) return;
        const startedAt = Date.now();
        const timer = window.setTimeout(() => onDismiss(toast.id), remainingRef.current);
        return () => {
            window.clearTimeout(timer);
            remainingRef.current = Math.max(remainingRef.current - (Date.now() - startedAt), 0);
        };
    }, [paused, toast.id, onDismiss]);

    const ToneIcon = TONE_ICONS[toast.tone ?? 'info'];

    return (
        <div
            className={[styles.toast, styles[toast.tone ?? 'info']].filter(Boolean).join(' ')}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
        >
            <span className={styles.icon}>
                <ToneIcon size={18} />
            </span>
            <div className={styles.body}>
                <p className={styles.title}>{toast.title}</p>
                {toast.description ? <p className={styles.description}>{toast.description}</p> : null}
            </div>
            {toast.action ? (
                <button
                    type="button"
                    className={styles.action}
                    onClick={() => {
                        toast.action?.onAction();
                        onDismiss(toast.id);
                    }}
                >
                    {toast.action.label}
                </button>
            ) : null}
            <button
                type="button"
                className={styles.close}
                aria-label="Dismiss notification"
                onClick={() => onDismiss(toast.id)}
            >
                <IconX size={14} />
            </button>
        </div>
    );
};

export const ToastProvider = ({ children }: { children: ReactNode }) => {
    const [toasts, setToasts] = useState<ToastRecord[]>([]);
    const nextIdRef = useRef(0);

    const notify = (options: ToastOptions) => {
        nextIdRef.current += 1;
        const id = nextIdRef.current;
        setToasts((current) => [...current.slice(-3), { ...options, id }]);
    };

    const dismiss = (id: number) => {
        setToasts((current) => current.filter((toast) => toast.id !== id));
    };

    return (
        <ToastContext.Provider value={{ notify, dismiss }}>
            {children}
            <div className={styles.viewport} role="region" aria-label="Notifications" aria-live="polite">
                {toasts.map((toast) => (
                    <ToastItem key={toast.id} toast={toast} onDismiss={dismiss} />
                ))}
            </div>
        </ToastContext.Provider>
    );
};