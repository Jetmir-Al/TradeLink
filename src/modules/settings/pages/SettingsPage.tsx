import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';
import ProfileTab from '../components/ProfileTab';
import TeamTab from '../components/TeamTab';
import WarehousesTab from '../components/WarehousesTab';
import RolesPermissionsTab from '../components/RolesPermissionsTab';
import styles from './styles/SettingsPage.module.css';

type SettingsTab = 'profile' | 'team' | 'warehouses' | 'roles';

const TABS: ReadonlyArray<{ id: SettingsTab; label: string }> = [
    { id: 'profile', label: 'Company Profile' },
    { id: 'team', label: 'Team & Approval Roles' },
    { id: 'roles', label: 'Roles & Permissions' },
    { id: 'warehouses', label: 'Shipping Warehouses' }
];

const SUPPORTS_FOCUSGROUP = 'focusGroup' in HTMLElement.prototype;

const SettingsPage = () => {
    const [tab, setTab] = useState<SettingsTab>('profile');
    const tablistRef = useRef<HTMLDivElement>(null);
    const panelsRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const panels = panelsRef.current;
        if (!panels) return;
        const handlers: Array<[Element, () => void]> = [];
        for (const panel of panels.querySelectorAll<HTMLElement>('[data-panel]')) {
            const handler = () => setTab(panel.dataset.panel as SettingsTab);
            panel.addEventListener('beforematch', handler);
            handlers.push([panel, handler]);
        }
        return () => {
            for (const [panel, handler] of handlers) panel.removeEventListener('beforematch', handler);
        };
    }, []);

    const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
        if (SUPPORTS_FOCUSGROUP) return;
        const index = TABS.findIndex((entry) => entry.id === tab);
        let next: number;
        if (event.key === 'ArrowRight') next = (index + 1) % TABS.length;
        else if (event.key === 'ArrowLeft') next = (index - 1 + TABS.length) % TABS.length;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = TABS.length - 1;
        else return;
        event.preventDefault();
        setTab(TABS[next].id);
        const buttons = tablistRef.current?.querySelectorAll<HTMLButtonElement>('button');
        buttons?.[next]?.focus();
    };

    return (
        <section className={styles.page} aria-labelledby="settings-title">
            <header className={styles.header}>
                <div className={styles.heading}>
                    <p className={styles.eyebrow}>Administration</p>
                    <h1 id="settings-title" className={styles.title}>
                        Organization Settings
                    </h1>
                    <p className={styles.subtitle}>
                        Entities, seats, approval flows, and receiving infrastructure
                    </p>
                </div>
            </header>

            <div
                ref={tablistRef}
                className={styles.tablist}
                onKeyDown={handleKeyDown}
                {...(SUPPORTS_FOCUSGROUP
                    ? { focusgroup: 'tablist nomemory' }
                    : { role: 'tablist' })}
                aria-label="Organization settings sections"
            >
                {TABS.map((entry) => (
                    <button
                        key={entry.id}
                        type="button"
                        id={`settings-tab-${entry.id}`}
                        className={styles.tab}
                        aria-selected={tab === entry.id}
                        {...(SUPPORTS_FOCUSGROUP
                            ? tab === entry.id
                                ? { focusgroupstart: '' }
                                : {}
                            : { role: 'tab', tabIndex: tab === entry.id ? 0 : -1 })}
                        onClick={() => setTab(entry.id)}
                    >
                        {entry.label}
                    </button>
                ))}
            </div>

            <div ref={panelsRef} className={styles.panels}>
                {TABS.map((entry) => (
                    <div
                        key={entry.id}
                        role="tabpanel"
                        data-panel={entry.id}
                        aria-labelledby={`settings-tab-${entry.id}`}
                        hidden={tab === entry.id ? undefined : true}
                        ref={(el) => {
                            if (el && tab !== entry.id) el.setAttribute('hidden', 'until-found');
                        }}
                    >
                        {entry.id === 'profile' ? (
                            <ProfileTab />
                        ) : entry.id === 'team' ? (
                            <TeamTab />
                        ) : entry.id === 'roles' ? (
                            <RolesPermissionsTab />
                        ) : (
                            <WarehousesTab />
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
};

export default SettingsPage;