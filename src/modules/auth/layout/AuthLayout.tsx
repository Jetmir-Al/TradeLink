import type { ReactNode } from 'react';
import { TooltipProvider } from '../../../components/ui/Tooltip/Tooltip';
import AuthBrandPanel from '../components/AuthBrandPanel';
import styles from './styles/AuthLayout.module.css';

export type AuthLayoutProps = {
    children: ReactNode;
    topAction?: ReactNode;
    brandTitle?: ReactNode;
    brandSummary?: ReactNode;
};

const AuthLayout = ({ children, topAction, brandTitle, brandSummary }: AuthLayoutProps) => (
    <TooltipProvider delayDuration={200}>
        <div className={styles.layout}>
            <AuthBrandPanel title={brandTitle} summary={brandSummary} />

            <div className={styles.formSide}>
                <header className={styles.formTop}>
                    <span className={styles.mark} aria-hidden="true">
                        <span className={styles.markTile}>TL</span>
                        <span className={styles.markWord}>TradeLink</span>
                    </span>
                    <div className={styles.topActions}>{topAction}</div>
                </header>

                <main className={styles.formArea}>{children}</main>

                <footer className={styles.legal}>
                    <span>© {new Date().getFullYear()} TradeLink Commerce B.V.</span>
                    <span className={styles.legalDot} aria-hidden="true" />
                    <span>Terms</span>
                    <span className={styles.legalDot} aria-hidden="true" />
                    <span>Privacy</span>
                    <span className={styles.legalDot} aria-hidden="true" />
                    <span>Security</span>
                </footer>
            </div>
        </div>
    </TooltipProvider>
);

export default AuthLayout;
