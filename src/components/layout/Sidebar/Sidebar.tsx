import { Link, useLocation } from 'react-router';
import type { ReactElement } from 'react';
import type { NavItem } from '../navConfig';
import { PRIMARY_NAV, UTILITY_NAV } from '../navConfig';
import { ChevronDown as IconChevronDown, PanelLeftClose as IconRailToggle } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipTrigger } from '../../ui/Tooltip/Tooltip';
import styles from '../styles/Sidebar.module.css';

export type SidebarProps = {
    variant?: 'desktop' | 'drawer';
    collapsed?: boolean;
    onToggleCollapse?: () => void;
    onNavigate?: () => void;
};

const withTooltip = (node: ReactElement, label: string, hint: string, enabled: boolean) => {
    if (!enabled) return node;
    return (
        <Tooltip>
            <TooltipTrigger asChild>{node}</TooltipTrigger>
            <TooltipContent side="right" className={styles.tip}>
                <span className={styles.tipTitle}>{label}</span>
                <span className={styles.tipHint}>{hint}</span>
            </TooltipContent>
        </Tooltip>
    );
};

export type SidebarRowProps = {
    item: NavItem;
    active: boolean;
    compact: boolean;
    tipEnabled: boolean;
    onSelect?: () => void;
};

const SidebarRow = ({ item, active, compact, tipEnabled, onSelect }: SidebarRowProps) => {
    const Icon = item.icon;
    const classes = [styles.row, active ? styles.rowActive : '', compact ? styles.rowCompact : '']
        .filter(Boolean)
        .join(' ');

    const label = (
        <>
            <span className={styles.iconWrap}>
                <Icon size={20} />
                {item.badge && compact ? <span className={styles.dotBadge} aria-hidden="true" /> : null}
            </span>
            <span className={styles.text}>
                <span className={styles.rowLabel}>{item.label}</span>
                {!compact ? <span className={styles.rowHint}>{item.hint}</span> : null}
            </span>
            {item.badge && !compact ? <span className={styles.badge}>{item.badge}</span> : null}
        </>
    );

    const row = item.path ? (
        <Link
            to={item.path}
            className={classes}
            aria-current={active ? 'page' : undefined}
            onClick={onSelect}
        >
            {label}
        </Link>
    ) : (
        <button type="button" className={classes} onClick={onSelect} data-placeholder="true">
            {label}
        </button>
    );

    return <li className={styles.listItem}>{withTooltip(row, item.label, item.hint, tipEnabled)}</li>;
};

const Sidebar = ({ variant = 'desktop', collapsed = false, onToggleCollapse, onNavigate }: SidebarProps) => {
    const { pathname } = useLocation();
    const compact = variant === 'desktop' && collapsed;
    const tipEnabled = compact;

    return (
        <aside
            className={[styles.sidebar, variant === 'desktop' ? styles.desktop : styles.drawer, compact ? styles.collapsed : '']
                .filter(Boolean)
                .join(' ')}
            aria-label={variant === 'drawer' ? 'Navigation menu' : 'Primary navigation'}
        >
            <header className={styles.header}>
                <Link to="/dashboard" className={styles.brand} onClick={onNavigate}>
                    <span className={styles.brandTile} aria-hidden="true">
                        TL
                    </span>
                    {!compact ? (
                        <span className={styles.brandText}>
                            <span className={styles.brandWord}>TradeLink</span>
                            <span className={styles.brandEnv}>Workspace</span>
                        </span>
                    ) : null}
                </Link>

                {variant === 'desktop' && onToggleCollapse ? (
                    <button
                        type="button"
                        className={styles.collapseButton}
                        onClick={onToggleCollapse}
                        aria-expanded={!collapsed}
                        aria-label={collapsed ? 'Expand navigation' : 'Collapse navigation'}
                        title={collapsed ? 'Expand navigation' : 'Collapse navigation'}
                    >
                        {collapsed ? (
                            <IconChevronDown size={18} className={styles.expandChevron} />
                        ) : (
                            <IconRailToggle size={18} />
                        )}
                    </button>
                ) : null}
            </header>

            <nav className={styles.scroll}>
                <p className={styles.groupLabel}>{compact ? <span className={styles.srOnly}>Workspace</span> : 'Workspace'}</p>
                <ul className={styles.list}>
                    {PRIMARY_NAV.map((item) => (
                        <SidebarRow
                            key={item.id}
                            item={item}
                            active={item.path === pathname}
                            compact={compact}
                            tipEnabled={tipEnabled}
                            onSelect={onNavigate}
                        />
                    ))}
                </ul>

                <p className={styles.groupLabel}>{compact ? <span className={styles.srOnly}>Support</span> : 'Support'}</p>
                <ul className={styles.list}>
                    {UTILITY_NAV.map((item) => (
                        <SidebarRow
                            key={item.id}
                            item={item}
                            active={item.path === pathname}
                            compact={compact}
                            tipEnabled={tipEnabled}
                            onSelect={onNavigate}
                        />
                    ))}
                </ul>
            </nav>

            <footer className={styles.footer}>
                <div className={[styles.orgCard, compact ? styles.orgCardCompact : ''].filter(Boolean).join(' ')}>
                    <span className={styles.orgTile} aria-hidden="true">
                        AI
                    </span>
                    {!compact ? (
                        <span className={styles.orgText}>
                            <span className={styles.orgName}>Acme Industrial Supply</span>
                            <span className={styles.orgMeta}>Buyer Tier · NL00210957</span>
                        </span>
                    ) : null}
                </div>
            </footer>
        </aside>
    );
};

export default Sidebar;
