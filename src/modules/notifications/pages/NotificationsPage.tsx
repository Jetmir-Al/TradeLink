import { useState } from 'react';
import { Link } from 'react-router';
import Button from '../../../components/ui/Button/Button';
import { ArrowRight as IconArrowRight, Check as IconCheck, Trash2 as IconTrash } from 'lucide-react';
import { useToast } from '../../../components/ui/Toast/toastContext';
import { NOTIFICATION_CATEGORY_LABELS, notificationRelativeTime } from '../../../data/notifications';
import type { NotificationCategory } from '../../../data/notifications';
import { useNotifications } from '../notificationContext';
import { CATEGORY_ICONS } from '../categoryIcons';
import styles from './styles/NotificationsPage.module.css';

type FilterId = 'all' | 'unread' | NotificationCategory;

const FILTERS: ReadonlyArray<{ id: FilterId; label: string }> = [
    { id: 'all', label: 'All' },
    { id: 'unread', label: 'Unread' },
    { id: 'orders', label: 'Orders & Approvals' },
    { id: 'billing', label: 'Billing & Invoices' },
    { id: 'inventory', label: 'Inventory Alerts' }
];

const NotificationsPage = () => {
    const { notifications, unreadCount, markRead, markAllRead, clearRead, restore } = useNotifications();
    const { notify } = useToast();
    const [filter, setFilter] = useState<FilterId>('all');

    const countFor = (id: FilterId): number => {
        if (id === 'all') return notifications.length;
        if (id === 'unread') return unreadCount;
        return notifications.filter((item) => item.category === id).length;
    };

    const rows = notifications.filter((item) => {
        if (filter === 'all') return true;
        if (filter === 'unread') return !item.read;
        return item.category === filter;
    });

    const readCount = notifications.length - unreadCount;

    const handleClearRead = () => {
        const removed = clearRead();
        if (removed.length === 0) return;
        notify({
            title: 'Read notifications cleared',
            description: `${removed.length} notification${removed.length === 1 ? '' : 's'} removed from the feed.`,
            tone: 'info',
            action: { label: 'Undo', onAction: () => restore(removed) }
        });
    };

    const handleMarkAll = () => {
        markAllRead();
        notify({ title: 'All notifications marked as read', tone: 'success' });
    };

    return (
        <section className={styles.page} aria-labelledby="notifications-title">
            <header className={styles.header}>
                <div className={styles.heading}>
                    <p className={styles.eyebrow}>Activity</p>
                    <h1 id="notifications-title" className={styles.title}>
                        Notifications
                    </h1>
                    <p className={styles.subtitle}>
                        Order approvals, shipment milestones, billing deadlines, and stock alerts
                    </p>
                </div>
                <div className={styles.bulk}>
                    <Button variant="secondary" size="sm" onClick={handleMarkAll} disabled={unreadCount === 0}>
                        <IconCheck size={16} />
                        Mark All Read
                    </Button>
                    <Button variant="ghost" size="sm" onClick={handleClearRead} disabled={readCount === 0}>
                        <IconTrash size={16} />
                        Clear Read
                    </Button>
                </div>
            </header>

            <div className={styles.tabs} role="group" aria-label="Filter notifications">
                {FILTERS.map((entry) => (
                    <button
                        key={entry.id}
                        type="button"
                        className={styles.tab}
                        aria-pressed={filter === entry.id}
                        onClick={() => setFilter(entry.id)}
                    >
                        {entry.label}
                        <span className={styles.tabCount}>{countFor(entry.id)}</span>
                    </button>
                ))}
            </div>

            <p className={styles.srOnly} role="status">
                {rows.length} notification{rows.length === 1 ? '' : 's'} shown, {unreadCount} unread
            </p>

            {rows.length === 0 ? (
                <div className={styles.empty}>
                    <p className={styles.emptyTitle}>
                        {filter === 'unread' ? 'You are all caught up' : 'No notifications here'}
                    </p>
                    <p className={styles.emptyText}>
                        {filter === 'unread'
                            ? 'Every alert has been reviewed. New activity will appear in the bell menu.'
                            : 'Nothing matches this filter yet. Activity lands here as orders, invoices, and stock change.'}
                    </p>
                    {filter !== 'all' ? (
                        <Button variant="secondary" size="sm" onClick={() => setFilter('all')}>
                            Show all notifications
                        </Button>
                    ) : null}
                </div>
            ) : (
                <ul className={styles.feed}>
                    {rows.map((item) => {
                        const CategoryIcon = CATEGORY_ICONS[item.category];
                        return (
                            <li key={item.id}>
                                <article
                                    className={styles.row}
                                    data-tone={item.tone}
                                    data-unread={item.read ? undefined : true}
                                >
                                    <button
                                        type="button"
                                        className={styles.rowMain}
                                        onClick={() => markRead(item.id)}
                                        aria-label={`${item.read ? 'Read' : 'Unread'}: ${item.title}. ${item.body}`}
                                    >
                                        <span className={styles.rowIcon} aria-hidden="true">
                                            <CategoryIcon size={18} />
                                        </span>
                                        <span className={styles.rowBody}>
                                            <span className={styles.rowTitle}>
                                                {item.title}
                                                {!item.read ? <span className={styles.unreadDot} aria-hidden="true" /> : null}
                                            </span>
                                            <span className={styles.rowText}>{item.body}</span>
                                            <span className={styles.rowMeta}>
                                                <span className={styles.categoryTag}>
                                                    {NOTIFICATION_CATEGORY_LABELS[item.category]}
                                                </span>
                                                <span className={styles.time}>
                                                    {notificationRelativeTime(item.timestamp)}
                                                </span>
                                            </span>
                                        </span>
                                    </button>
                                    {item.read && item.action ? (
                                        <Link to={item.action.to} className={styles.rowAction}>
                                            {item.action.label}
                                            <IconArrowRight size={14} />
                                        </Link>
                                    ) : (
                                        <span className={styles.rowHint}>Click to mark read</span>
                                    )}
                                </article>
                            </li>
                        );
                    })}
                </ul>
            )}
        </section>
    );
};

export default NotificationsPage;