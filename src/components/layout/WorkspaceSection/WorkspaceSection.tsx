import { useLocation } from 'react-router';
import { getPageMeta } from '../navConfig';
import styles from '../styles/WorkspaceSection.module.css';

const METRIC_PLACEHOLDERS = ['Open orders', 'Awaiting fulfilment', 'Credit utilisation'];

const WorkspaceSection = () => {
    const { pathname } = useLocation();
    const meta = getPageMeta(pathname);
    const Icon = meta.icon;

    return (
        <section className={styles.section} aria-labelledby="workspace-section-title">
            <header className={styles.header}>
                <span className={styles.tile}>
                    <Icon size={22} />
                </span>
                <div className={styles.heading}>
                    <p className={styles.eyebrow}>Workspace</p>
                    <h1 id="workspace-section-title" className={styles.title}>
                        {meta.label}
                    </h1>
                    <p className={styles.hint}>{meta.hint}</p>
                </div>
                <code className={styles.route}>{meta.path}</code>
            </header>

            <div className={styles.metrics}>
                {METRIC_PLACEHOLDERS.map((label) => (
                    <article key={label} className={styles.metric}>
                        <p className={styles.metricLabel}>{label}</p>
                        <p className={styles.metricValue}>—</p>
                        <p className={styles.metricFoot}>Awaiting data source</p>
                    </article>
                ))}
            </div>

            <div className={styles.panel}>
                <p className={styles.panelTitle}>Nothing to show yet</p>
                <p className={styles.panelBody}>
                    This section is a routed UI shell. Endpoints, query stores and tables plug in here once the backend
                    contracts are finalised — navigation, layout and design tokens are already wired.
                </p>
                <div className={styles.rows} aria-hidden="true">
                    {[0, 1, 2, 3].map((row) => (
                        <div key={row} className={styles.row}>
                            <span className={styles.skeletonCellWide} />
                            <span className={styles.skeletonCell} />
                            <span className={styles.skeletonCell} />
                            <span className={styles.skeletonCellNarrow} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default WorkspaceSection;
