import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Bell as IconBell } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '../../ui/Popover/Popover';
import { useNotifications } from '../../../modules/notifications/notificationContext';
import { CATEGORY_ICONS } from '../../../modules/notifications/categoryIcons';
import { notificationRelativeTime } from '../../../data/notifications';
import styles from '../styles/Notifications.module.css';

const NotificationsPopover = () => {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const { notifications, unreadCount, markRead, markAllRead } = useNotifications();
    const latest = notifications.slice(0, 5);

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <button
                    type="button"
                    className={styles.trigger}
                    aria-label={
                        unreadCount > 0
                            ? `Notifications, ${unreadCount} unread`
                            : 'Notifications, none unread'
                    }
                >
                    <IconBell size={19} />
                    {unreadCount > 0 ? (
                        <span className={styles.badge} aria-hidden="true">
                            {unreadCount}
                        </span>
                    ) : null}
                </button>
            </PopoverTrigger>
            <PopoverContent align="end" sideOffset={8} className={styles.content}>
                <header className={styles.header}>
                    <p className={styles.title}>Notifications</p>
                    <span className={styles.count}>{unreadCount} unread</span>
                    <button
                        type="button"
                        className={styles.markAll}
                        onClick={markAllRead}
                        disabled={unreadCount === 0}
                    >
                        Mark all as read
                    </button>
                </header>
                <ul className={styles.list}>
                    {latest.map((item) => {
                        const CategoryIcon = CATEGORY_ICONS[item.category];
                        return (
                            <li key={item.id}>
                                <button
                                    type="button"
                                    className={styles.item}
                                    data-tone={item.tone}
                                    data-unread={item.read ? undefined : true}
                                    onClick={() => {
                                        markRead(item.id);
                                        if (item.action) {
                                            setOpen(false);
                                            navigate(item.action.to);
                                        }
                                    }}
                                >
                                    <span className={styles.itemIcon} aria-hidden="true">
                                        <CategoryIcon size={16} />
                                    </span>
                                    <span className={styles.itemBody}>
                                        <span className={styles.itemTitle}>
                                            {item.title}
                                            {!item.read ? <span className={styles.unreadDot} aria-label="Unread" /> : null}
                                        </span>
                                        <span className={styles.itemText}>{item.body}</span>
                                        <span className={styles.itemMeta}>{notificationRelativeTime(item.timestamp)}</span>
                                    </span>
                                </button>
                            </li>
                        );
                    })}
                </ul>
                <footer className={styles.footer}>
                    <Link to="/notifications" className={styles.viewAll} onClick={() => setOpen(false)}>
                        View All Notifications
                    </Link>
                </footer>
            </PopoverContent>
        </Popover>
    );
};

export default NotificationsPopover;