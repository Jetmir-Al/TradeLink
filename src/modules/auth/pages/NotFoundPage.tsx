import { Link, useLocation } from 'react-router';
import Button from '../../../components/ui/Button/Button';
import styles from './styles/NotFoundPage.module.css';

const DESTINATIONS = [
    { label: 'Quick order matrix', note: 'orders / quick-order' },
    { label: 'Supplier catalogue', note: 'catalogue / skus' },
    { label: 'Shipments & backorders', note: 'fulfilment' },
    { label: 'Credit limits & terms', note: 'finance' }
];

const NotFoundPage = () => {
    const location = useLocation();

    return (
        <div className={styles.page}>
            <div className={styles.inner}>
                <header className={styles.header}>
                    <Link to="/login" className={styles.brand}>
                        <span className={styles.brandTile} aria-hidden="true">
                            TL
                        </span>
                        <span className={styles.brandWord}>TradeLink</span>
                    </Link>
                    <span className={styles.code} aria-hidden="true">
                        404
                    </span>
                </header>

                <section className={styles.card}>
                    <p className={styles.eyebrow}>Route not found</p>
                    <h1 className={styles.title}>This workspace view does not exist</h1>
                    <p className={styles.summary}>
                        The link may point to a module your organization is not licensed for, or a route that changed after a
                        release. Nothing was broken on your side.
                    </p>

                    <div className={styles.diagnostic}>
                        <span className={styles.diagnosticLabel}>Requested path</span>
                        <code className={styles.diagnosticValue}>{location.pathname}</code>
                    </div>

                    <div className={styles.actions}>
                        <Button asChild size="lg">
                            <Link to="/login">Go to sign in</Link>
                        </Button>
                        <Button asChild variant="secondary" size="lg">
                            <Link to="/register">Register an organization</Link>
                        </Button>
                        <Button asChild variant="ghost" size="lg">
                            <Link to="/">Back to workspace</Link>
                        </Button>
                    </div>

                    <div className={styles.destinations}>
                        <p className={styles.destinationsTitle}>Frequently opened</p>
                        <ul className={styles.destinationList}>
                            {DESTINATIONS.map((item) => (
                                <li key={item.label} className={styles.destination}>
                                    <span className={styles.destinationLabel}>{item.label}</span>
                                    <span className={styles.destinationNote}>{item.note}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <footer className={styles.footer}>
                    <span>Still stuck? Email support@tradelink.io from your registered work address.</span>
                    <span className={styles.footerRef}>Ref TL-404</span>
                </footer>
            </div>
        </div>
    );
};

export default NotFoundPage;
