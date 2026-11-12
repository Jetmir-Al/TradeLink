import { useId } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import styles from './styles/AuthTabs.module.css';

export type AuthTabItem<T extends string> = {
    id: T;
    step: string;
    label: string;
    hint: string;
    completed: boolean;
    locked: boolean;
};

export type AuthTabsProps<T extends string> = {
    tabs: ReadonlyArray<AuthTabItem<T>>;
    activeId: T;
    onChange: (id: T) => void;
    children: (activeId: T) => ReactNode;
};

const CheckGlyph = () => (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={styles.check}>
        <path d="m5 13 4.5 4.5L19 7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
);

const LockGlyph = () => (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={styles.lock}>
        <rect x="5.5" y="11" width="13" height="9" rx="2" fill="none" stroke="currentColor" strokeWidth="1.7" />
        <path d="M8.5 11V8.5a3.5 3.5 0 0 1 7 0V11" fill="none" stroke="currentColor" strokeWidth="1.7" />
    </svg>
);

function AuthTabs<T extends string>({ tabs, activeId, onChange, children }: AuthTabsProps<T>) {
    const baseId = useId();

    const focusRelative = (fromIndex: number, direction: 1 | -1) => {
        for (let offset = 1; offset <= tabs.length; offset += 1) {
            const next = (fromIndex + direction * offset + tabs.length) % tabs.length;
            const tab = tabs[next];
            if (!tab.locked) {
                onChange(tab.id);
                document.getElementById(`${baseId}-tab-${tab.id}`)?.focus();
                return;
            }
        }
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
        if (event.key === 'ArrowRight') {
            event.preventDefault();
            focusRelative(index, 1);
        } else if (event.key === 'ArrowLeft') {
            event.preventDefault();
            focusRelative(index, -1);
        } else if (event.key === 'Home') {
            event.preventDefault();
            focusRelative(0, 1);
        } else if (event.key === 'End') {
            event.preventDefault();
            focusRelative(tabs.length - 1, -1);
        }
    };

    return (
        <div className={styles.wrapper}>
            <div className={styles.tablist} role="tablist" aria-label="Registration steps">
                {tabs.map((tab, index) => {
                    const isActive = tab.id === activeId;
                    return (
                        <button
                            key={tab.id}
                            id={`${baseId}-tab-${tab.id}`}
                            type="button"
                            role="tab"
                            className={[styles.tab, isActive ? styles.tabActive : '', tab.completed ? styles.tabDone : '']
                                .filter(Boolean)
                                .join(' ')}
                            aria-selected={isActive}
                            aria-controls={`${baseId}-panel-${tab.id}`}
                            tabIndex={isActive ? 0 : -1}
                            disabled={tab.locked}
                            onClick={() => onChange(tab.id)}
                            onKeyDown={(event) => handleKeyDown(event, index)}
                        >
                            <span className={styles.step} aria-hidden="true">
                                {tab.locked ? <LockGlyph /> : tab.completed ? <CheckGlyph /> : tab.step}
                            </span>
                            <span className={styles.text}>
                                <span className={styles.label}>{tab.label}</span>
                                <span className={styles.hint}>{tab.hint}</span>
                            </span>
                        </button>
                    );
                })}
            </div>

            <div
                className={styles.panel}
                role="tabpanel"
                id={`${baseId}-panel-${activeId}`}
                aria-labelledby={`${baseId}-tab-${activeId}`}
                tabIndex={0}
            >
                {children(activeId)}
            </div>
        </div>
    );
}

export default AuthTabs;
