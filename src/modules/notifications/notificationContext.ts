import { createContext, useContext } from 'react';
import type { AppNotification } from '../../data/notifications';

export type NotificationsContextValue = {
    notifications: AppNotification[];
    unreadCount: number;
    markRead: (id: string) => void;
    markAllRead: () => void;
    clearRead: () => AppNotification[];
    restore: (items: AppNotification[]) => void;
};

export const NotificationsContext = createContext<NotificationsContextValue | null>(null);

export const useNotifications = (): NotificationsContextValue => {
    const context = useContext(NotificationsContext);
    if (!context) throw new Error('useNotifications must be used within NotificationsProvider');
    return context;
};