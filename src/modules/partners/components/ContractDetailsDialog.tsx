import { Link } from 'react-router';
import Button from '../../../components/ui/Button/Button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle
} from '../../../components/ui/Dialog/Dialog';
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge';
import type { BadgeTone } from '../../../components/ui/StatusBadge/StatusBadge';
import { ArrowRight as IconArrowRight, Calendar as IconCalendar, Truck as IconTruck } from 'lucide-react';
import { PARTNER_STATUS_LABELS, partnerSkuCount } from '../../../data/partners';
import type { PartnerStatus, TradingPartner } from '../../../data/partners';
import { formatCurrency } from '../../../utils/format';
import styles from './styles/ContractDetailsDialog.module.css';

const STATUS_TONES: Record<PartnerStatus, BadgeTone> = {
    verified: 'success',
    pending: 'warning',
    'on-hold': 'danger'
};

type ContractDetailsDialogProps = {
    partner: TradingPartner | null;
    onClose: () => void;
    onEditTerms: (partner: TradingPartner) => void;
};

const ContractDetailsDialog = ({ partner, onClose, onEditTerms }: ContractDetailsDialogProps) => (
    <Dialog open={partner !== null} onOpenChange={(open) => { if (!open) onClose(); }}>
        {partner ? (
            <DialogContent className={styles.sheet}>
                <DialogTitle>{partner.name}</DialogTitle>
                <DialogDescription>
                    {partner.region} · {partner.country} · Partner since{' '}
                    <span className="font-mono">{partner.onboardedYear}</span>
                </DialogDescription>

                <div className={styles.statusRow}>
                    <StatusBadge tone={STATUS_TONES[partner.status]}>
                        {PARTNER_STATUS_LABELS[partner.status]}
                    </StatusBadge>
                    <span className={styles.termsTag}>{partner.terms}</span>
                    <span className={styles.termsTag}>
                        Tax/VAT <span className="font-mono">{partner.taxId}</span>
                    </span>
                </div>

                <h3 className={styles.sectionTitle}>Primary account manager</h3>
                <dl className={styles.metaGrid}>
                    <div className={styles.metaItem}>
                        <dt>Contact</dt>
                        <dd>{partner.accountManager.name}</dd>
                    </div>
                    <div className={styles.metaItem}>
                        <dt>Email</dt>
                        <dd className={styles.wrap}>{partner.accountManager.email}</dd>
                    </div>
                    <div className={styles.metaItem}>
                        <dt>Phone</dt>
                        <dd className="font-mono">{partner.accountManager.phone}</dd>
                    </div>
                    <div className={styles.metaItem}>
                        <dt>Minimum Order Threshold</dt>
                        <dd className="price-tag">{formatCurrency(partner.minOrderValue)}</dd>
                    </div>
                </dl>

                <h3 className={styles.sectionTitle}>Warehouse dispatch hubs</h3>
                {partner.dispatchHubs.length > 0 ? (
                    <ul className={styles.hubList}>
                        {partner.dispatchHubs.map((hub) => (
                            <li key={hub} className={styles.hub}>
                                <IconTruck size={16} className={styles.hubIcon} />
                                {hub}
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p className={styles.emptyNote}>No dispatch hubs registered yet — pending onboarding.</p>
                )}

                <h3 className={styles.sectionTitle}>Remittance details</h3>
                <div className={styles.bankBlock}>
                    <p>
                        Bank <span className="font-mono">{partner.bank.name}</span>
                    </p>
                    <p>
                        SWIFT/BIC <span className="font-mono">{partner.bank.swift}</span>
                    </p>
                    <p>
                        Account <span className="font-mono">{partner.bank.account}</span>
                    </p>
                </div>

                <footer className={styles.actions}>
                    <Button variant="secondary" onClick={() => onEditTerms(partner)}>
                        <IconCalendar size={18} />
                        Edit Terms
                    </Button>
                    {partnerSkuCount(partner.name) > 0 ? (
                        <Button asChild>
                            <Link to={`/catalog?q=${encodeURIComponent(partner.name)}`}>
                                Browse Catalog
                                <IconArrowRight size={18} />
                            </Link>
                        </Button>
                    ) : null}
                </footer>
            </DialogContent>
        ) : null}
    </Dialog>
);

export default ContractDetailsDialog;