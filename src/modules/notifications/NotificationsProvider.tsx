import { useState } from 'react';
import type { ReactNode } from 'react';
import { SEED_NOTIFICATIONS } from '../../data/notifications';
import type { AppNotification } from '../../data/notifications';
import { NotificationsContext } from './notificationContext';

const byNewest = (a: AppNotification, b: AppNotification) =>
    new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();

export const NotificationsProvider = ({ children }: { children: ReactNode }) => {
    const [notifications, setNotifications] = useState<AppNotification[]>(SEED_NOTIFICATIONS);

    const markRead = (id: string) => {
        setNotifications((current) =>
            current.map((item) => (item.id === id && !item.read ? { ...item, read: true } : item))
        );
    };

    const markAllRead = () => {
        setNotifications((current) => current.map((item) => (item.read ? item : { ...item, read: true })));
    };

    const clearRead = (): AppNotification[] => {
        const removed = notifications.filter((item) => item.read);
        setNotifications((current) => current.filter((item) => !item.read));
        return removed;
    };

    const restore = (items: AppNotification[]) => {
        setNotifications((current) => [...current, ...items].sort(byNewest));
    };

    const unreadCount = notifications.filter((item) => !item.read).length;

    return (
        <NotificationsContext.Provider
            value={{ notifications, unreadCount, markRead, markAllRead, clearRead, restore }}
        >
            {children}
        </NotificationsContext.Provider>
    );
};