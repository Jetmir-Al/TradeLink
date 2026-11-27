import { Building2 as IconBuilding, ChevronDown as IconChevronDown, LogOut as IconSignOut, User as IconUser } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '../../ui/Dropdown/Dropdown';
import styles from '../styles/ProfileMenu.module.css';

const MENU_ITEMS = [
    { id: 'profile', label: 'Profile', Icon: IconUser },
    { id: 'company', label: 'Company Details', Icon: IconBuilding },
];

const ProfileMenu = () => (
    <DropdownMenu>
        <DropdownMenuTrigger asChild>
            <button type="button" className={styles.trigger} aria-label="Account menu">
                <span className={styles.avatar} aria-hidden="true">
                    JA
                </span>
                <span className={styles.identity}>
                    <span className={styles.name}>Jordan Avery</span>
                    <span className={styles.role}>Procurement Admin</span>
                </span>
                <IconChevronDown size={16} className={styles.chevron} />
            </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" sideOffset={8} className={styles.content}>
            <DropdownMenuLabel className={styles.orgLabel}>
                Acme Industrial Supply · Buyer Tier
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            {MENU_ITEMS.map(({ id, label, Icon }) => (
                <DropdownMenuItem key={id} className={styles.item} data-placeholder="true">
                    <span className={styles.itemIcon} aria-hidden="true">
                        <Icon size={16} />
                    </span>
                    {label}
                </DropdownMenuItem>
            ))}
            <DropdownMenuSeparator />
            <DropdownMenuItem className={styles.item} data-placeholder="true">
                <span className={styles.itemIcon} aria-hidden="true">
                    <IconSignOut size={16} />
                </span>
                Log Out
            </DropdownMenuItem>
            <p className={styles.note}>UI-only preview · session actions are inert</p>
        </DropdownMenuContent>
    </DropdownMenu>
);

export default ProfileMenu;
