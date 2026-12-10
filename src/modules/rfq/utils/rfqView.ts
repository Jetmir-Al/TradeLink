import { daysUntilExpiry, rfqQuotedTotal, rfqTargetTotal, rfqUnits } from '../../../data/rfq';
import type { Rfq, RfqStatus } from '../../../data/rfq';
import { formatDate } from '../../../utils/format';

export type RfqTab = 'all' | 'awaiting' | 'quoted' | 'converted' | 'expired';

export const RFQ_TABS: Array<{ value: RfqTab; label: string }> = [
    { value: 'all', label: 'All RFQs' },
    { value: 'awaiting', label: 'Open / Awaiting Quote' },
    { value: 'quoted', label: 'Quote Received' },
    { value: 'converted', label: 'Accepted / Converted' },
    { value: 'expired', label: 'Expired' }
];

export const matchesTab = (rfq: Rfq, tab: RfqTab): boolean => tab === 'all' || rfq.status === tab;

export type RfqSortKey = 'id' | 'expiry' | 'value';
export type SortDirection = 'ascending' | 'descending';

export const SORT_LABELS: Record<RfqSortKey, string> = {
    id: 'RFQ number',
    expiry: 'Quote validity',
    value: 'Quoted or target value'
};

export const compareRfqs = (a: Rfq, b: Rfq, key: RfqSortKey): number => {
    if (key === 'id') return a.id.localeCompare(b.id);
    if (key === 'expiry') return a.validUntil.localeCompare(b.validUntil);
    return (rfqQuotedTotal(a) ?? rfqTargetTotal(a)) - (rfqQuotedTotal(b) ?? rfqTargetTotal(b));
};

export const expiryCaption = (rfq: Rfq): { text: string; urgent: boolean } => {
    if (rfq.status === 'converted') {
        return { text: rfq.convertedOn ? `Converted ${formatDate(rfq.convertedOn)}` : 'Converted', urgent: false };
    }
    if (rfq.status === 'closed') return { text: 'Closed by buyer', urgent: false };
    const days = daysUntilExpiry(rfq);
    if (rfq.status === 'expired' || days < 0) return { text: `Expired ${formatDate(rfq.validUntil)}`, urgent: false };
    if (days === 0) return { text: 'Expires today', urgent: true };
    if (days <= 3) return { text: `Expires in ${days} day${days === 1 ? '' : 's'}`, urgent: true };
    return { text: `${rfqUnits(rfq)} units requested`, urgent: false };
};

export const STATUS_TONES: Record<RfqStatus, 'info' | 'warning' | 'success' | 'danger' | 'neutral'> = {
    awaiting: 'warning',
    quoted: 'info',
    converted: 'success',
    expired: 'danger',
    closed: 'neutral'
};