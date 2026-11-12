import type { ReactNode } from 'react';
import styles from './styles/AuthBrandPanel.module.css';

const CAPABILITIES = [
    'Quick-order matrix with live tiered pricing and MOQ guardrails',
    'Purchase orders routed to your supplier network with approval trails',
    'Shipment, backorder and credit-limit visibility per organization'
];

export type AuthBrandPanelProps = {
    title?: ReactNode;
    summary?: ReactNode;
};

const AuthBrandPanel = ({ title, summary }: AuthBrandPanelProps) => (
    <aside className={styles.panel}>
        <div className={styles.inner}>
            <span className={styles.brand}>
                <svg className={styles.logo} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path d="M3 7.5 12 3l9 4.5-9 4.5-9-4.5Z" fill="currentColor" opacity="0.95" />
                    <path d="M3 12.5 12 17l9-4.5" stroke="currentColor" strokeWidth="1.6" fill="none" opacity="0.7" />
                    <path d="M3 17 12 21.5 21 17" stroke="currentColor" strokeWidth="1.6" fill="none" opacity="0.4" />
                </svg>
                <span className={styles.brandWord}>TradeLink</span>
            </span>

            <div className={styles.copy}>
                <span className={styles.eyebrow}>B2B Wholesale Network</span>
                <h2 className={styles.title}>
                    {title ?? 'Order flow, supply terms and fulfilment in one workspace.'}
                </h2>
                <p className={styles.summary}>
                    {summary ??
                        'Access is scoped to your organization. Sign in with the work account your procurement admin invited.'}
                </p>

                <ul className={styles.list}>
                    {CAPABILITIES.map((item) => (
                        <li key={item} className={styles.listItem}>
                            <span className={styles.tick} aria-hidden="true" />
                            <span>{item}</span>
                        </li>
                    ))}
                </ul>
            </div>

            <dl className={styles.stats}>
                <div className={styles.stat}>
                    <dt>Suppliers</dt>
                    <dd>4,180+</dd>
                </div>
                <div className={styles.stat}>
                    <dt>SKUs indexed</dt>
                    <dd>2.4M</dd>
                </div>
                <div className={styles.stat}>
                    <dt>Avg. PO cycle</dt>
                    <dd>-63%</dd>
                </div>
            </dl>

            <div className={styles.compliance}>
                <span className={styles.badge}>SOC 2 Type II</span>
                <span className={styles.badge}>GDPR ready</span>
                <span className={styles.badge}>ISO 27001</span>
            </div>
        </div>
    </aside>
);

export default AuthBrandPanel;
