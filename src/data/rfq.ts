import { findSku, tierPriceFor } from './catalog';

export type RfqStatus = 'awaiting' | 'quoted' | 'converted' | 'expired' | 'closed';

export const RFQ_STATUS_LABELS: Record<RfqStatus, string> = {
    awaiting: 'Awaiting Supplier',
    quoted: 'Quote Received',
    converted: 'Converted to PO',
    expired: 'Expired',
    closed: 'Closed'
};

export type RfqTerms = 'Net 30' | 'Net 60';

export type RfqLine = {
    sku: string;
    description: string;
    qty: number;
    targetPrice: number;
    quotedPrice?: number;
};

export type Rfq = {
    id: string;
    subject: string;
    supplier: string;
    submittedOn: string;
    desiredDelivery: string;
    validUntil: string;
    terms: RfqTerms;
    status: RfqStatus;
    lines: RfqLine[];
    notes: string;
    supplierNotes?: string;
    freightTerms?: string;
    poRef?: string;
    convertedOn?: string;
    counterCount?: number;
};

export const RFQ_NOW = new Date('2026-11-24T09:30:00');

export const SEED_RFQS: Rfq[] = [
    {
        id: 'RFQ-2026-1048',
        subject: 'Q4 Warehouse Automation Bearings Restock',
        supplier: 'Precision Bearing Co.',
        submittedOn: '2026-11-19',
        desiredDelivery: '2026-12-08',
        validUntil: '2026-12-03',
        terms: 'Net 30',
        status: 'quoted',
        lines: [
            { sku: 'SKU-4409', description: 'Steel Ball Bearings 6204-2RS', qty: 150, targetPrice: 39.9, quotedPrice: 40.6 },
            { sku: 'SKU-4412', description: 'Tapered Roller Bearing 30206', qty: 80, targetPrice: 80.5, quotedPrice: 81.9 },
            { sku: 'SKU-4417', description: 'Pillow Block Bearing UCP205', qty: 120, targetPrice: 18.9, quotedPrice: 19.25 },
            { sku: 'SKU-4423', description: 'Needle Roller Bearing HK2020', qty: 60, targetPrice: 26.2, quotedPrice: 26.7 },
            { sku: 'SKU-8821', description: 'Deep Groove Ball Bearing 6205-2RS', qty: 50, targetPrice: 35.8, quotedPrice: 36.4 }
        ],
        notes: 'Palletize by SKU, max 40 boxes per pallet. ISPM-15 heat-treated pallets required. Include mill certs with ASN.',
        supplierNotes:
            'Quote holds for 14 days from issue. SKF allocation confirmed for 6204-2RS; Timken 30206 subject to prior sale. Volume break applied at consolidated 460 units.',
        freightTerms: 'Freight prepaid & added · $185.00 flat · liftgate included · FOB Pittsburgh PA'
    },
    {
        id: 'RFQ-2026-1047',
        subject: 'Hydraulic Overhaul Kit — Press Line 3',
        supplier: 'HydraFlow Systems',
        submittedOn: '2026-11-20',
        desiredDelivery: '2026-12-18',
        validUntil: '2026-12-10',
        terms: 'Net 30',
        status: 'awaiting',
        lines: [
            { sku: 'SKU-6204', description: 'Hydraulic Hose 2SN DN12', qty: 24, targetPrice: 118.0 },
            { sku: 'SKU-6210', description: 'Quick-Connect Coupler ISO 7241-A', qty: 40, targetPrice: 52.5 },
            { sku: 'SKU-6217', description: 'Hydraulic Filter Element HF6177', qty: 100, targetPrice: 22.4 },
            { sku: 'SKU-6223', description: 'Gear Pump CBN-E310', qty: 12, targetPrice: 182.0 }
        ],
        notes: 'Hose assemblies must ship with capped ends and pressure-test certs. Stagger delivery: hoses and couplers first, pumps within 2 weeks.'
    },
    {
        id: 'RFQ-2026-1046',
        subject: 'Annual Fastener Contract — M10/M8 Program',
        supplier: 'FastenRight Industrial',
        submittedOn: '2026-11-15',
        desiredDelivery: '2026-12-05',
        validUntil: '2026-11-26',
        terms: 'Net 60',
        status: 'quoted',
        lines: [
            { sku: 'SKU-5102', description: 'Hex Bolts M10×50 A2-70', qty: 300, targetPrice: 29.8, quotedPrice: 30.4 },
            { sku: 'SKU-5108', description: 'Nylon Insert Lock Nuts M10', qty: 250, targetPrice: 23.2, quotedPrice: 23.8 },
            { sku: 'SKU-5115', description: 'Socket Head Cap Screws M8×25', qty: 400, targetPrice: 18.4, quotedPrice: 18.85 },
            { sku: 'SKU-5121', description: 'Stainless Flat Washers M12', qty: 150, targetPrice: 14.9, quotedPrice: 15.25 }
        ],
        notes: 'Annual blanket pricing with quarterly releases. Kanban bins labeled per dock. RoHS + REACH declarations required per lot.',
        supplierNotes:
            'Contract pricing locked for 12 months at stated volumes ±15%. Quarterly releases billed Net 60. Washers subject to mill surcharge review in Q2.',
        freightTerms: 'Freight prepaid · no charge above $10,000 goods value · FOB Columbus OH'
    },
    {
        id: 'RFQ-2026-1045',
        subject: 'Winter PPE Refresh — All Docks',
        supplier: 'SafeGuard Supply',
        submittedOn: '2026-11-08',
        desiredDelivery: '2026-11-20',
        validUntil: '2026-11-18',
        terms: 'Net 30',
        status: 'converted',
        poRef: 'PO-2026-0145',
        convertedOn: '2026-11-12',
        lines: [
            { sku: 'SKU-7301', description: 'Nitrile-Coated Work Gloves L', qty: 40, targetPrice: 16.2, quotedPrice: 16.5 },
            { sku: 'SKU-7305', description: 'Safety Goggles Anti-Fog Z87.1', qty: 25, targetPrice: 45.0, quotedPrice: 45.9 },
            { sku: 'SKU-7312', description: 'Hard Hat Type II Class E', qty: 36, targetPrice: 26.5, quotedPrice: 27.0 },
            { sku: 'SKU-7318', description: 'Ear Plugs Corded 32 dB', qty: 30, targetPrice: 34.0, quotedPrice: 34.6 }
        ],
        notes: 'Mixed-size glove cartons acceptable. Deliver to Dock 1 with appointment window 08:00–12:00.',
        supplierNotes: 'Accepted quote converted to PO-2026-0145 on Nov 12. PPE lots ship with EN/ANSI conformity sheets.',
        freightTerms: 'Freight prepaid & added · $95.00 · FOB Dayton OH'
    },
    {
        id: 'RFQ-2026-1044',
        subject: 'Control Panel Components — Line 2 Retrofit',
        supplier: 'VoltEdge Controls',
        submittedOn: '2026-10-28',
        desiredDelivery: '2026-11-22',
        validUntil: '2026-11-10',
        terms: 'Net 30',
        status: 'expired',
        lines: [
            { sku: 'SKU-8102', description: 'Contactor 3-Pole 25A AC-3', qty: 30, targetPrice: 47.5, quotedPrice: 48.9 },
            { sku: 'SKU-8117', description: 'DIN Rail Relay 24VDC 2CO', qty: 40, targetPrice: 58.0, quotedPrice: 60.2 },
            { sku: 'SKU-8124', description: 'Inductive Proximity Sensor M18', qty: 60, targetPrice: 27.8, quotedPrice: 28.6 },
            { sku: 'SKU-8131', description: 'Motor Protection Breaker 4–6.3A', qty: 20, targetPrice: 70.0, quotedPrice: 72.4 }
        ],
        notes: 'UL 508A panel shop requires date codes within 12 months. Quote expired before buyer review — resubmit for current pricing.',
        supplierNotes: 'Quote validity lapsed Nov 10. Component lead times have moved; request a fresh quote before converting.',
        freightTerms: 'Freight collect · buyer account · FOB Chicago IL'
    },
    {
        id: 'RFQ-2026-1043',
        subject: 'Q1 Safety Consumables Blanket Quote',
        supplier: 'SafeGuard Supply',
        submittedOn: '2026-11-22',
        desiredDelivery: '2027-01-05',
        validUntil: '2026-12-01',
        terms: 'Net 60',
        status: 'awaiting',
        lines: [
            { sku: 'SKU-7301', description: 'Nitrile-Coated Work Gloves L', qty: 200, targetPrice: 15.8 },
            { sku: 'SKU-7318', description: 'Ear Plugs Corded 32 dB', qty: 120, targetPrice: 33.5 }
        ],
        notes: 'Blanket quote for Q1 monthly releases. Price must hold through Mar 31, 2027. Consolidated billing per release.'
    }
];

export const rfqUnits = (rfq: Rfq): number => rfq.lines.reduce((sum, line) => sum + line.qty, 0);

export const rfqTargetTotal = (rfq: Rfq): number =>
    rfq.lines.reduce((sum, line) => sum + line.qty * line.targetPrice, 0);

export const rfqQuotedTotal = (rfq: Rfq): number | null => {
    if (rfq.lines.length === 0 || rfq.lines.some((line) => line.quotedPrice === undefined)) return null;
    return rfq.lines.reduce((sum, line) => sum + line.qty * (line.quotedPrice ?? 0), 0);
};

export const rfqListTotal = (rfq: Rfq): number =>
    rfq.lines.reduce((sum, line) => {
        const sku = findSku(line.sku);
        return sum + (sku ? tierPriceFor(sku, line.qty) * line.qty : 0);
    }, 0);

export const lineCatalogPrice = (line: RfqLine): number | null => {
    const sku = findSku(line.sku);
    return sku ? tierPriceFor(sku, line.qty) : null;
};

export const lineSavingsPct = (line: RfqLine): number | null => {
    const catalog = lineCatalogPrice(line);
    if (catalog === null || catalog === 0 || line.quotedPrice === undefined) return null;
    return ((catalog - line.quotedPrice) / catalog) * 100;
};

export const daysUntilExpiry = (rfq: Rfq, now: Date = RFQ_NOW): number => {
    const expiryDay = new Date(`${rfq.validUntil}T00:00:00`).getTime();
    const nowDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    return Math.round((expiryDay - nowDay) / (24 * 60 * 60 * 1000));
};