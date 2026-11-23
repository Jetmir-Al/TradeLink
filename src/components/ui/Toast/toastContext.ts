import { createContext, useContext } from 'react';

export type ToastTone = 'info' | 'success' | 'warning' | 'danger';

export type ToastOptions = {
    title: string;
    description?: string;
    tone?: ToastTone;
    action?: { label: string; onAction: () => void };
    duration?: number;
};

export type ToastContextValue = {
    notify: (options: ToastOptions) => void;
    dismiss: (id: number) => void;
};

export const ToastContext = createContext<ToastContextValue | null>(null);

export const useToast = (): ToastContextValue => {
    const context = useContext(ToastContext);
    if (!context) throw new Error('useToast requires a ToastProvider ancestor');
    return context;
};