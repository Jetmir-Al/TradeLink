import { useEffect, useState } from 'react';
import { IconMoon, IconSun } from '../NavIcons';
import styles from '../styles/ThemeToggle.module.css';

export type ThemeName = 'dark' | 'light';

const preferredTheme = (): ThemeName => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return 'light';
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

const ThemeToggle = () => {
    const [theme, setTheme] = useState<ThemeName>(preferredTheme);

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
    }, [theme]);

    const isDark = theme === 'dark';

    return (
        <button
            type="button"
            className={styles.toggle}
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
            aria-pressed={isDark}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
        >
            {isDark ? <IconSun size={19} /> : <IconMoon size={19} />}
        </button>
    );
};

export default ThemeToggle;
