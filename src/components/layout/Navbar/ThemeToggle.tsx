import { useEffect, useState } from 'react';
import { Moon as IconMoon, Sun as IconSun } from 'lucide-react';
import styles from '../styles/ThemeToggle.module.css';

export type ThemeName = 'dark' | 'light';

const STORAGE_KEY = 'tradelink-color-scheme';

const systemTheme = (): ThemeName =>
    window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

const readOverride = (): ThemeName | null => {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        return stored === 'light' || stored === 'dark' ? stored : null;
    } catch {
        return null;
    }
};

const ThemeToggle = () => {
    const [override, setOverride] = useState<ThemeName | null>(readOverride);
    const [system, setSystem] = useState<ThemeName>(systemTheme);

    useEffect(() => {
        const query = window.matchMedia('(prefers-color-scheme: dark)');
        const onChange = (event: MediaQueryListEvent) => setSystem(event.matches ? 'dark' : 'light');
        query.addEventListener('change', onChange);
        return () => query.removeEventListener('change', onChange);
    }, []);

    useEffect(() => {
        const onStorage = (event: StorageEvent) => {
            if (event.key === STORAGE_KEY) setOverride(readOverride());
        };
        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
    }, []);

    useEffect(() => {
        const root = document.documentElement;
        if (override) root.dataset.theme = override;
        else delete root.dataset.theme;
    }, [override]);

    const resolved: ThemeName = override ?? system;
    const isDark = resolved === 'dark';

    const toggle = () => {
        const target: ThemeName = isDark ? 'light' : 'dark';
        // Toggling back to the system scheme clears the override instead of pinning it.
        if (target === systemTheme()) {
            try {
                localStorage.removeItem(STORAGE_KEY);
            } catch {
                /* storage unavailable: still follow the system scheme */
            }
            setOverride(null);
        } else {
            try {
                localStorage.setItem(STORAGE_KEY, target);
            } catch {
                /* storage unavailable: override applies for this session only */
            }
            setOverride(target);
        }
    };

    return (
        <button
            type="button"
            className={styles.toggle}
            onClick={toggle}
            aria-pressed={isDark}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        >
            {isDark ? <IconSun size={19} /> : <IconMoon size={19} />}
        </button>
    );
};

export default ThemeToggle;