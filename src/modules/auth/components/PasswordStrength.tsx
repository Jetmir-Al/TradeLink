import { passwordRules, passwordScore, STRENGTH_LABELS } from '../utils/authValidation';
import styles from './styles/PasswordStrength.module.css';

export type PasswordStrengthProps = {
    value: string;
    id?: string;
};

const PasswordStrength = ({ value, id }: PasswordStrengthProps) => {
    const score = passwordScore(value);
    const rules = passwordRules(value);

    return (
        <div className={styles.strength} id={id}>
            <div className={styles.barRow} aria-hidden="true">
                {[1, 2, 3, 4].map((step) => (
                    <span key={step} className={[styles.segment, step <= score ? styles[`score${score}`] : ''].filter(Boolean).join(' ')} />
                ))}
            </div>
            <p className={styles.label} aria-live="polite">
                <span className={styles.labelText}>Password strength</span>
                <span className={[styles.badge, styles[`badge${score}`]].join(' ')}>{STRENGTH_LABELS[score]}</span>
            </p>
            <ul className={styles.rules}>
                {rules.map((rule) => (
                    <li key={rule.id} className={[styles.rule, rule.passed ? styles.rulePassed : ''].filter(Boolean).join(' ')}>
                        <span className={styles.marker} aria-hidden="true" />
                        {rule.label}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default PasswordStrength;
