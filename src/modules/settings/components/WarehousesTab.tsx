import { useState } from 'react';
import Button from '../../../components/ui/Button/Button';
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge';
import { useToast } from '../../../components/ui/Toast/toastContext';
import { Check as IconCheck, Truck as IconTruck } from 'lucide-react';
import { WAREHOUSES } from '../../../data/organization';
import type { Warehouse } from '../../../data/organization';
import styles from './styles/WarehousesTab.module.css';

const WarehousesTab = () => {
    const { notify } = useToast();
    const [warehouses, setWarehouses] = useState<Warehouse[]>(() => WAREHOUSES.map((warehouse) => ({ ...warehouse })));
    const [announcement, setAnnouncement] = useState('');

    const setDefault = (target: Warehouse) => {
        const previousDefault = warehouses.find((warehouse) => warehouse.isDefault)?.id;
        setWarehouses((current) =>
            current.map((warehouse) => ({ ...warehouse, isDefault: warehouse.id === target.id }))
        );
        setAnnouncement(`${target.label} is now the default receiving hub`);
        notify({
            title: 'Default receiving hub updated',
            description: `New purchase orders ship to ${target.dock} unless overridden.`,
            tone: 'success',
            action: {
                label: 'Undo',
                onAction: () =>
                    setWarehouses((current) =>
                        current.map((warehouse) => ({ ...warehouse, isDefault: warehouse.id === previousDefault }))
                    )
            }
        });
    };

    return (
        <div className={styles.card}>
            <header className={styles.cardHeader}>
                <h2 className={styles.cardTitle}>Shipping Warehouses</h2>
                <p className={styles.cardText}>
                    Receiving docks available on purchase orders. The default hub pre-fills new orders.
                </p>
            </header>

            <div className={styles.grid}>
                {warehouses.map((warehouse) => (
                    <article
                        key={warehouse.id}
                        className={styles.hub}
                        data-default={warehouse.isDefault || undefined}
                        aria-label={warehouse.label}
                    >
                        <header className={styles.hubHeader}>
                            <span className={styles.hubIcon}>
                                <IconTruck size={18} />
                            </span>
                            <h3 className={styles.hubTitle}>{warehouse.label}</h3>
                            {warehouse.isDefault ? (
                                <StatusBadge tone="success">Default Receiving Hub</StatusBadge>
                            ) : null}
                        </header>
                        <p className={styles.hubAddress}>{warehouse.address}</p>
                        <p className={styles.hubContact}>{warehouse.contact}</p>
                        <footer className={styles.hubActions}>
                            {warehouse.isDefault ? (
                                <span className={styles.defaultNote}>
                                    <IconCheck size={14} />
                                    Used on new purchase orders
                                </span>
                            ) : (
                                <Button variant="secondary" size="sm" onClick={() => setDefault(warehouse)}>
                                    Set as Default
                                </Button>
                            )}
                        </footer>
                    </article>
                ))}
            </div>

            <p role="status" className={styles.srOnly}>
                {announcement}
            </p>
        </div>
    );
};

export default WarehousesTab;