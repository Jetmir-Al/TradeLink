import { useState } from 'react';
import type { TextFieldProps } from '../../../components/ui/TextField/TextField';
import TextField from '../../../components/ui/TextField/TextField';
import styles from './styles/PasswordField.module.css';

const EyeIcon = () => (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={styles.icon}>
        <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
);

const EyeOffIcon = () => (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={styles.icon}>
        <path d="M4 4l16 16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M9.6 5.9A9.6 9.6 0 0 1 12 5.6c6 0 9.5 6.4 9.5 6.4a17 17 0 0 1-3.2 3.9M6.4 7.9A16.6 16.6 0 0 0 2.5 12S6 18.4 12 18.4c1 0 1.9-.2 2.7-.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
);

const PasswordField = (props: TextFieldProps) => {
    const [visible, setVisible] = useState(false);

    return (
        <TextField
            {...props}
            type={visible ? 'text' : 'password'}
            className={[styles.wrapper, props.className || ''].filter(Boolean).join(' ')}
            trailing={
                <button
                    type="button"
                    className={styles.toggle}
                    aria-pressed={visible}
                    aria-label={visible ? 'Hide password' : 'Show password'}
                    onClick={() => setVisible((current) => !current)}
                >
                    {visible ? <EyeOffIcon /> : <EyeIcon />}
                    <span className={styles.toggleText}>{visible ? 'Hide' : 'Show'}</span>
                </button>
            }
        />
    );
};

export default PasswordField;
