import { Link, useLocation } from 'react-router';
import { getPageMeta } from '../navConfig';
import { Menu as IconMenu, Plus as IconPlus } from 'lucide-react';
import Button from '../../ui/Button/Button';
import GlobalSearch from './GlobalSearch';
import NotificationsPopover from './NotificationsPopover';
import ProfileMenu from './ProfileMenu';
import ThemeToggle from './ThemeToggle';
import styles from '../styles/Navbar.module.css';

export type NavbarProps = {
    onOpenDrawer: () => void;
};

const Navbar = ({ onOpenDrawer }: NavbarProps) => {
    const { pathname } = useLocation();
    const meta = getPageMeta(pathname);

    return (
        <header className={styles.navbar}>
            <div className={styles.left}>
                <button
                    type="button"
                    className={styles.drawerTrigger}
                    onClick={onOpenDrawer}
                    aria-label="Open navigation"
                    title="Open navigation"
                >
                    <IconMenu size={20} />
                </button>
                <nav aria-label="Breadcrumbs" className={styles.crumbNav}>
                    <ol className={styles.crumbs}>
                        <li className={styles.crumbRoot}>
                            <Link to="/dashboard" className={styles.crumbLink}>
                                Workspace
                            </Link>
                        </li>
                        <li className={styles.crumbCurrent}>
                            <Link to={pathname} className={styles.crumbLink} aria-current="page">
                                {meta.label}
                            </Link>
                        </li>
                    </ol>
                </nav>
            </div>

            <div className={styles.center}>
                <GlobalSearch />
            </div>

            <div className={styles.right}>
                <Button asChild variant="primary" size="sm">
                    <Link to="/quick-order">
                        <IconPlus size={18} />
                        New Order
                    </Link>
                </Button>
                <NotificationsPopover />
                <ThemeToggle />
                <ProfileMenu />
            </div>
        </header>
    );
};

export default Navbar;
