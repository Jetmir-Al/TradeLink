import { useState } from 'react';
import Button from '../../../components/ui/Button/Button';
import { useToast } from '../../../components/ui/Toast/toastContext';
import { Plus as IconPlus, Search as IconSearch } from 'lucide-react';
import { TRADING_PARTNERS } from '../../../data/partners';
import type { PartnerStatus, TradingPartner } from '../../../data/partners';
import { downloadTextDocument } from '../../../utils/orderDocuments';
import ContractDetailsDialog from '../components/ContractDetailsDialog';
import EditTermsDialog from '../components/EditTermsDialog';
import type { TermsUpdate } from '../components/EditTermsDialog';
import InvitePartnerDialog from '../components/InvitePartnerDialog';
import type { InvitePartnerDraft } from '../components/InvitePartnerDialog';
import PartnerCard from '../components/PartnerCard';
import styles from './styles/PartnersPage.module.css';

type StatusFilter = 'all' | PartnerStatus;

const STATUS_FILTERS: ReadonlyArray<{ value: StatusFilter; label: string }> = [
    { value: 'all', label: 'All Partners' },
    { value: 'verified', label: 'Verified Active' },
    { value: 'pending', label: 'Pending Onboarding' },
    { value: 'on-hold', label: 'On Hold' }
];

type PartnerSort = 'name' | 'volume' | 'sla';

const SORT_OPTIONS: ReadonlyArray<{ value: PartnerSort; label: string }> = [
    { value: 'volume', label: 'YTD Volume (high to low)' },
    { value: 'name', label: 'Name (A to Z)' },
    { value: 'sla', label: 'On-Time SLA (high to low)' }
];

const nameCollator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

const comparePartners = (a: TradingPartner, b: TradingPartner, sort: PartnerSort): number => {
    if (sort === 'name') return nameCollator.compare(a.name, b.name);
    if (sort === 'sla') return (b.slaPercent ?? -1) - (a.slaPercent ?? -1);
    return b.ytdVolume - a.ytdVolume;
};

const PartnersPage = () => {
    const { notify } = useToast();
    const [partners, setPartners] = useState<TradingPartner[]>(() => TRADING_PARTNERS.map((partner) => ({ ...partner })));
    const [query, setQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
    const [sort, setSort] = useState<PartnerSort>('volume');
    const [inviteOpen, setInviteOpen] = useState(false);
    const [detailsId, setDetailsId] = useState<string | null>(null);
    const [termsId, setTermsId] = useState<string | null>(null);
    const [announcement, setAnnouncement] = useState('');

    const normalizedQuery = query.trim().toLowerCase();
    const base = partners.filter((partner) => {
        if (!normalizedQuery) return true;
        return (
            partner.name.toLowerCase().includes(normalizedQuery) ||
            partner.region.toLowerCase().includes(normalizedQuery) ||
            partner.country.toLowerCase().includes(normalizedQuery) ||
            partner.taxId.toLowerCase().includes(normalizedQuery)
        );
    });

    const filterCounts = STATUS_FILTERS.map((entry) => ({
        ...entry,
        count: base.filter((partner) => entry.value === 'all' || partner.status === entry.value).length
    }));

    const visible = base
        .filter((partner) => statusFilter === 'all' || partner.status === statusFilter)
        .sort((a, b) => comparePartners(a, b, sort));

    const detailsPartner = partners.find((partner) => partner.id === detailsId) ?? null;
    const termsPartner = partners.find((partner) => partner.id === termsId) ?? null;
    const hasFilters = normalizedQuery !== '' || statusFilter !== 'all';

    const patchPartner = (id: string, patch: Partial<TradingPartner>) => {
        setPartners((current) => current.map((partner) => (partner.id === id ? { ...partner, ...patch } : partner)));
    };

    const handleInvite = (draft: InvitePartnerDraft) => {
        const partner: TradingPartner = {
            id: `invited-${partners.length + 1}`,
            name: draft.name,
            region: 'Awaiting onboarding',
            country: '—',
            status: 'pending',
            terms: draft.terms,
            slaPercent: null,
            ytdVolume: 0,
            taxId: draft.taxId,
            onboardedYear: 2026,
            accountManager: { name: 'Unassigned', email: draft.email, phone: '—' },
            dispatchHubs: [],
            minOrderValue: 0,
            bank: { name: 'Pending verification', swift: '—', account: '—' }
        };
        setPartners((current) => [partner, ...current]);
        setInviteOpen(false);
        setAnnouncement(`${draft.name} invited, pending review`);
        notify({
            title: 'Invitation sent',
            description: `${draft.name} was added as Pending Review. Onboarding docs go to ${draft.email}.`,
            tone: 'success'
        });
    };

    const handleSaveTerms = (partner: TradingPartner, update: TermsUpdate) => {
        const previous = { terms: partner.terms, minOrderValue: partner.minOrderValue };
        patchPartner(partner.id, update);
        setTermsId(null);
        setAnnouncement(`${partner.name} terms updated to ${update.terms}`);
        notify({
            title: 'Contract terms updated',
            description: `${partner.name} now trades on ${update.terms}.`,
            tone: 'success',
            action: { label: 'Undo', onAction: () => patchPartner(partner.id, previous) }
        });
    };

    const handleToggleSuspend = (partner: TradingPartner) => {
        const previous = partner.status;
        const next: PartnerStatus = previous === 'on-hold' ? 'verified' : 'on-hold';
        patchPartner(partner.id, { status: next });
        if (next === 'on-hold') {
            setAnnouncement(`${partner.name} suspended`);
            notify({
                title: `${partner.name} suspended`,
                description: 'New purchase orders are blocked until the partner is reactivated.',
                tone: 'warning',
                action: { label: 'Undo', onAction: () => patchPartner(partner.id, { status: previous }) }
            });
        } else {
            setAnnouncement(`${partner.name} reactivated`);
            notify({
                title: `${partner.name} reactivated`,
                description: 'The partner can receive new purchase orders again.',
                tone: 'success',
                action: { label: 'Undo', onAction: () => patchPartner(partner.id, { status: previous }) }
            });
        }
    };

    const handleDownloadCert = (partner: TradingPartner) => {
        const isUs = partner.country === 'United States';
        const filename = `${partner.id}-${isUs ? 'w9' : 'vat-cert'}.txt`;
        downloadTextDocument(filename, [
            isUs ? 'TradeLink - Form W-9 Summary (mock)' : 'TradeLink - VAT Registration Certificate (mock)',
            `Legal entity: ${partner.name}`,
            `Tax/VAT ID: ${partner.taxId}`,
            `Registered region: ${partner.region}, ${partner.country}`,
            `Trading partner since: ${partner.onboardedYear}`,
            `Verification status: ${partner.status}`,
            `Account manager: ${partner.accountManager.name} <${partner.accountManager.email}>`,
            '',
            'Generated from the TradeLink workspace (mock data).'
        ]);
        notify({
            title: isUs ? 'W-9 downloaded' : 'VAT certificate downloaded',
            description: `${filename} saved to your device.`,
            tone: 'info'
        });
    };

    const clearFilters = () => {
        setQuery('');
        setStatusFilter('all');
        setAnnouncement(`Filters cleared, ${partners.length} partners shown`);
    };

    return (
        <section className={styles.page} aria-labelledby="partners-title">
            <header className={styles.header}>
                <div className={styles.heading}>
                    <p className={styles.eyebrow}>Trading Network</p>
                    <h1 id="partners-title" className={styles.title}>
                        Suppliers &amp; Trading Partners
                    </h1>
                    <p className={styles.subtitle}>
                        Manage approved wholesale vendors, negotiated contract terms, and fulfillment SLAs
                    </p>
                </div>
                <Button onClick={() => setInviteOpen(true)}>
                    <IconPlus size={18} />
                    Invite Trading Partner
                </Button>
            </header>

            <div className={styles.tabs} role="group" aria-label="Filter partners by status">
                {filterCounts.map((entry) => (
                    <button
                        key={entry.value}
                        type="button"
                        className={styles.tab}
                        aria-pressed={statusFilter === entry.value}
                        onClick={() => setStatusFilter(entry.value)}
                    >
                        {entry.label}
                        <span className={`${styles.tabCount} font-mono`}>{entry.count}</span>
                    </button>
                ))}
            </div>

            <div className={styles.toolbarCard}>
                <div className={styles.toolbar} role="group" aria-label="Search and sort partners">
                    <div className={styles.searchWrap}>
                        <IconSearch size={16} className={styles.searchIcon} />
                        <input
                            type="search"
                            className={styles.searchInput}
                            placeholder="Search by partner name, region, or Tax/VAT ID..."
                            aria-label="Search trading partners"
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                        />
                    </div>
                    <select
                        className={styles.sortSelect}
                        aria-label="Sort partners"
                        value={sort}
                        onChange={(event) => setSort(event.target.value as PartnerSort)}
                    >
                        {SORT_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                    <span className={styles.count}>
                        <span className="font-mono">{visible.length}</span> of{' '}
                        <span className="font-mono">{partners.length}</span> partners
                    </span>
                </div>
            </div>

            {visible.length === 0 ? (
                <div className={styles.empty} role="status">
                    <p className={styles.emptyTitle}>No partners match your filters.</p>
                    <p className={styles.emptyText}>
                        Try a different name or region, or widen the status filter.
                    </p>
                    <Button variant="secondary" onClick={clearFilters}>
                        Clear filters
                    </Button>
                </div>
            ) : (
                <div className={styles.grid}>
                    {visible.map((partner) => (
                        <PartnerCard
                            key={partner.id}
                            partner={partner}
                            onDetails={(target) => setDetailsId(target.id)}
                            onEditTerms={(target) => setTermsId(target.id)}
                            onDownloadCert={handleDownloadCert}
                            onToggleSuspend={handleToggleSuspend}
                        />
                    ))}
                </div>
            )}

            {hasFilters && visible.length > 0 ? (
                <div className={styles.clearRow}>
                    <Button variant="ghost" size="sm" onClick={clearFilters}>
                        Clear filters
                    </Button>
                </div>
            ) : null}

            <p role="status" className={styles.srOnly}>
                {announcement}
            </p>

            <InvitePartnerDialog
                open={inviteOpen}
                onClose={() => setInviteOpen(false)}
                onCreate={handleInvite}
            />
            <ContractDetailsDialog
                partner={detailsPartner}
                onClose={() => setDetailsId(null)}
                onEditTerms={(target) => {
                    setDetailsId(null);
                    setTermsId(target.id);
                }}
            />
            <EditTermsDialog
                partner={termsPartner}
                onClose={() => setTermsId(null)}
                onSave={handleSaveTerms}
            />
        </section>
    );
};

export default PartnersPage;