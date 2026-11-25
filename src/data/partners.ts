import { CATALOG } from './catalog';

export type PartnerStatus = 'verified' | 'pending' | 'on-hold';

export const PARTNER_STATUS_LABELS: Record<PartnerStatus, string> = {
    verified: 'Verified Vendor',
    pending: 'Pending Review',
    'on-hold': 'On Hold'
};

export type PaymentTerms = 'Net 30' | 'Net 45' | 'Net 60' | 'Prepaid' | 'Wire Transfer';

export const PAYMENT_TERMS_OPTIONS: ReadonlyArray<{ value: PaymentTerms; label: string }> = [
    { value: 'Net 30', label: 'Net 30' },
    { value: 'Net 45', label: 'Net 45' },
    { value: 'Net 60', label: 'Net 60' },
    { value: 'Prepaid', label: 'Prepaid' },
    { value: 'Wire Transfer', label: 'Wire Transfer' }
];

export type PartnerBank = {
    name: string;
    swift: string;
    account: string;
};

export type TradingPartner = {
    id: string;
    name: string;
    region: string;
    country: string;
    status: PartnerStatus;
    terms: PaymentTerms;
    slaPercent: number | null;
    ytdVolume: number;
    taxId: string;
    onboardedYear: number;
    accountManager: {
        name: string;
        email: string;
        phone: string;
    };
    dispatchHubs: string[];
    minOrderValue: number;
    bank: PartnerBank;
};

export const TRADING_PARTNERS: TradingPartner[] = [
    {
        id: 'precision-bearing',
        name: 'Precision Bearing Co.',
        region: 'Cleveland, OH',
        country: 'United States',
        status: 'verified',
        terms: 'Net 30',
        slaPercent: 98.4,
        ytdVolume: 512400,
        taxId: 'US EIN 34-2210987',
        onboardedYear: 2019,
        accountManager: {
            name: 'Elena Vasquez',
            email: 'elena.vasquez@precisionbearing.com',
            phone: '+1 (216) 555-0142'
        },
        dispatchHubs: ['Cleveland, OH · Dock A', 'Dallas, TX · Cross-dock'],
        minOrderValue: 2500,
        bank: { name: 'First Meridian Bank', swift: 'FMRBUS33', account: '****4471' }
    },
    {
        id: 'fastenright',
        name: 'FastenRight Industrial',
        region: 'Columbus, OH',
        country: 'United States',
        status: 'verified',
        terms: 'Net 60',
        slaPercent: 96.8,
        ytdVolume: 348900,
        taxId: 'US EIN 31-1804552',
        onboardedYear: 2020,
        accountManager: {
            name: 'Marcus Webb',
            email: 'marcus.webb@fastenright.com',
            phone: '+1 (614) 555-0177'
        },
        dispatchHubs: ['Columbus, OH · Main DC'],
        minOrderValue: 1500,
        bank: { name: 'Ohio Commerce Bank', swift: 'OCMBUS31', account: '****8830' }
    },
    {
        id: 'hydraflow',
        name: 'HydraFlow Systems',
        region: 'Milwaukee, WI',
        country: 'United States',
        status: 'verified',
        terms: 'Net 30',
        slaPercent: 94.2,
        ytdVolume: 236750,
        taxId: 'US EIN 39-1663208',
        onboardedYear: 2018,
        accountManager: {
            name: 'Dana Kowalski',
            email: 'dana.kowalski@hydraflow.com',
            phone: '+1 (414) 555-0126'
        },
        dispatchHubs: ['Milwaukee, WI · Plant 2', 'Chicago, IL · Forward hub'],
        minOrderValue: 3000,
        bank: { name: 'Lakeshore Trust', swift: 'LKTRUS44', account: '****2216' }
    },
    {
        id: 'voltedge',
        name: 'VoltEdge Controls',
        region: 'Austin, TX',
        country: 'United States',
        status: 'verified',
        terms: 'Net 30',
        slaPercent: 97.5,
        ytdVolume: 56980,
        taxId: 'US EIN 74-2907311',
        onboardedYear: 2023,
        accountManager: {
            name: 'Ravi Patel',
            email: 'ravi.patel@voltedge.io',
            phone: '+1 (512) 555-0163'
        },
        dispatchHubs: ['Austin, TX · Assembly DC'],
        minOrderValue: 1000,
        bank: { name: 'Hill Country National', swift: 'HCNBUS41', account: '****6604' }
    },
    {
        id: 'safeguard',
        name: 'SafeGuard Supply',
        region: 'Reno, NV',
        country: 'United States',
        status: 'verified',
        terms: 'Net 30',
        slaPercent: 99.1,
        ytdVolume: 129600,
        taxId: 'US EIN 88-0459126',
        onboardedYear: 2021,
        accountManager: {
            name: 'Grace Liu',
            email: 'grace.liu@safeguardsupply.com',
            phone: '+1 (775) 555-0119'
        },
        dispatchHubs: ['Reno, NV · West DC', 'Cleveland, OH · Partner dock'],
        minOrderValue: 750,
        bank: { name: 'Sierra Pacific Bank', swift: 'SPBKUS66', account: '****9917' }
    },
    {
        id: 'nordic-fasteners',
        name: 'Nordic Industrial Fasteners AB',
        region: 'Gothenburg',
        country: 'Sweden',
        status: 'pending',
        terms: 'Net 60',
        slaPercent: null,
        ytdVolume: 0,
        taxId: 'SE VAT SE556677889901',
        onboardedYear: 2026,
        accountManager: {
            name: 'Astrid Lindqvist',
            email: 'astrid.lindqvist@nordicfasteners.se',
            phone: '+46 31 555 014'
        },
        dispatchHubs: ['Gothenburg, SE · Hamn terminal'],
        minOrderValue: 5000,
        bank: { name: 'Nordiska Handelsbanken', swift: 'NDEASESS', account: '****3158' }
    },
    {
        id: 'baltic-bearing',
        name: 'Baltic Bearing Works OU',
        region: 'Tallinn',
        country: 'Estonia',
        status: 'on-hold',
        terms: 'Net 30',
        slaPercent: 88.6,
        ytdVolume: 0,
        taxId: 'EE VAT EE102334455',
        onboardedYear: 2022,
        accountManager: {
            name: 'Jaan Tamm',
            email: 'jaan.tamm@balticbearing.ee',
            phone: '+372 6 555 021'
        },
        dispatchHubs: ['Tallinn, EE · Sadama DC'],
        minOrderValue: 2000,
        bank: { name: 'Baltic Union Pank', swift: 'BALTEE22', account: '****7742' }
    }
];

export const partnerSkuCount = (name: string): number =>
    CATALOG.filter((sku) => sku.supplier === name).length;

export const partnerMonogram = (name: string): string =>
    name
        .split(/\s+/)
        .filter((word) => /^[A-Za-z]/.test(word))
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join('');

export const findPartnerByName = (name: string): TradingPartner | undefined =>
    TRADING_PARTNERS.find((partner) => partner.name === name);