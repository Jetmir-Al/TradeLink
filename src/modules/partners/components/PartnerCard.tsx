import { Link } from 'react-router';
import Button from '../../../components/ui/Button/Button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from '../../../components/ui/Dropdown/Dropdown';
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge';
import type { BadgeTone } from '../../../components/ui/StatusBadge/StatusBadge';
import { ArrowRight as IconArrowRight, Calendar as IconCalendar, Check as IconCheck, Clock as IconClock, Download as IconDownload, FileText as IconFile, MoreHorizontal as IconDots, Package as IconBox, TrendingUp as IconTrendUp } from 'lucide-react';
import { PARTNER_STATUS_LABELS, partnerMonogram, partnerSkuCount } from '../../../data/partners';
import type { PartnerStatus, TradingPartner } from '../../../data/partners';
import { formatCurrency, formatInteger } from '../../../utils/format';
import styles from './styles/PartnerCard.module.css';

const STATUS_TONES: Record<PartnerStatus, BadgeTone> = {
    verified: 'success',
    pending: 'warning',
    'on-hold': 'danger'
};

type PartnerCardProps = {
    partner: TradingPartner;
    onDetails: (partner: TradingPartner) => void;
    onEditTerms: (partner: TradingPartner) => void;
    onDownloadCert: (partner: TradingPartner) => void;
    onToggleSuspend: (partner: TradingPartner) => void;
};

const PartnerCard = ({ partner, onDetails, onEditTerms, onDownloadCert, onToggleSuspend }: PartnerCardProps) => {
    const skuCount = partnerSkuCount(partner.name);
    const certLabel = partner.country === 'United States' ? 'Download W-9' : 'Download VAT Cert';

    return (
        <article className={styles.card} data-status={partner.status} aria-label={partner.name}>
            <header className={styles.header}>
                <span className={styles.monogram} aria-hidden="true">
                    {partnerMonogram(partner.name)}
                </span>
                <div className={styles.identity}>
                    <h2 className={styles.name}>{partner.name}</h2>
                    <p className={styles.region}>
                        {partner.region} · {partner.country}
                    </p>
                </div>
                <StatusBadge tone={STATUS_TONES[partner.status]}>
                    {PARTNER_STATUS_LABELS[partner.status]}
                </StatusBadge>
            </header>

            <dl className={styles.metrics}>
                <div className={styles.metric}>
                    <dt>
                        <IconBox size={14} className={styles.metricIcon} />
                        Active SKUs
                    </dt>
                    <dd className="font-mono">{formatInteger(skuCount)}</dd>
                </div>
                <div className={styles.metric}>
                    <dt>
                        <IconCalendar size={14} className={styles.metricIcon} />
                        Payment Terms
                    </dt>
                    <dd className="font-mono">{partner.terms}</dd>
                </div>
                <div className={styles.metric}>
                    <dt>
                        <IconClock size={14} className={styles.metricIcon} />
                        On-Time SLA
                    </dt>
                    <dd className="font-mono">
                        {partner.slaPercent === null ? '—' : `${partner.slaPercent.toFixed(1)}%`}
                    </dd>
                </div>
                <div className={styles.metric}>
                    <dt>
                        <IconTrendUp size={14} className={styles.metricIcon} />
                        YTD Volume
                    </dt>
                    <dd className="price-tag">{formatCurrency(partner.ytdVolume)}</dd>
                </div>
            </dl>

            <footer className={styles.actions}>
                {skuCount > 0 ? (
                    <Button variant="secondary" size="sm" asChild>
                        <Link to={`/catalog?q=${encodeURIComponent(partner.name)}`}>
                            Browse Catalog
                            <IconArrowRight size={14} />
                        </Link>
                    </Button>
                ) : (
                    <Button variant="secondary" size="sm" disabled>
                        Browse Catalog
                        <IconArrowRight size={14} />
                    </Button>
                )}
                <Button variant="ghost" size="sm" onClick={() => onDetails(partner)}>
                    <IconFile size={14} />
                    Contract &amp; Details
                </Button>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <button type="button" className={styles.moreButton} aria-label={`More actions for ${partner.name}`}>
                            <IconDots size={16} />
                        </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem className={styles.menuItem} onSelect={() => onEditTerms(partner)}>
                            <IconCalendar size={16} />
                            Edit Terms
                        </DropdownMenuItem>
                        <DropdownMenuItem className={styles.menuItem} onSelect={() => onDownloadCert(partner)}>
                            <IconDownload size={16} />
                            {certLabel}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        {partner.status === 'on-hold' ? (
                            <DropdownMenuItem className={styles.menuItem} onSelect={() => onToggleSuspend(partner)}>
                                <IconCheck size={16} />
                                Reactivate Partner
                            </DropdownMenuItem>
                        ) : (
                            <DropdownMenuItem className={`${styles.menuItem} ${styles.dangerItem}`} onSelect={() => onToggleSuspend(partner)}>
                                <IconClock size={16} />
                                Suspend Partner
                            </DropdownMenuItem>
                        )}
                    </DropdownMenuContent>
                </DropdownMenu>
            </footer>
        </article>
    );
};

export default PartnerCard;