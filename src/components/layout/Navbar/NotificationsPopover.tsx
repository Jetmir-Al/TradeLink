import { IconBell } from '../NavIcons';
import { Popover, PopoverContent, PopoverTrigger } from '../../ui/Popover/Popover';
import styles from '../styles/Notifications.module.css';

export type NotificationTone = 'success' | 'warning' | 'info';

export type WorkspaceNotification = {
    id: string;
    title: string;
    body: string;
    meta: string;
    tone: NotificationTone;
};

const NOTIFICATIONS: WorkspaceNotification[] = [
    {
        id: 'po-8941',
        title: 'PO-8941 shipped',
        body: '240 pcs · M8 hex bolts dispatched with DHL Freight, ETA 2 days.',
        meta: '12 min ago',
        tone: 'success',
    },
    {
        id: 'invoice-2207',
        title: 'Invoice INV-2207 overdue',
        body: 'Credit terms expired 6 days ago on the Nordwerk Components order.',
        meta: '1 h ago',
        tone: 'warning',
    },
    {
        id: 'sku-approval',
        title: '3 SKUs pending approval',
        body: 'New bulk pricing from Meridian Steel is waiting on your sign-off.',
        meta: 'Yesterday',
        tone: 'info',
    },
];

const NotificationsPopover = () => (
    <Popover>
        <PopoverTrigger asChild>
            <button type="button" className={styles.trigger} aria-label={`Notifications, ${NOTIFICATIONS.length} unread`}>
                <IconBell size={19} />
                <span className={styles.dot} aria-hidden="true" />
            </button>
        </PopoverTrigger>
        <PopoverContent align="end" sideOffset={8} className={styles.content}>
            <header className={styles.header}>
                <p className={styles.title}>Notifications</p>
                <span className={styles.count}>{NOTIFICATIONS.length} unread</span>
            </header>
            <ul className={styles.list}>
                {NOTIFICATIONS.map((item) => (
                    <li key={item.id}>
                        <button type="button" className={styles.item} data-tone={item.tone} data-placeholder="true">
                            <span className={styles.marker} aria-hidden="true" />
                            <span className={styles.itemBody}>
                                <span className={styles.itemTitle}>{item.title}</span>
                                <span className={styles.itemText}>{item.body}</span>
                                <span className={styles.itemMeta}>{item.meta}</span>
                            </span>
                        </button>
                    </li>
                ))}
            </ul>
            <footer className={styles.footer}>
                <span className={styles.note}>UI-only preview</span>
                <button type="button" className={styles.viewAll} data-placeholder="true">
                    View all activity
                </button>
            </footer>
        </PopoverContent>
    </Popover>
);

export default NotificationsPopover;
