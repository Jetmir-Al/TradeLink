export type CategoryId = 'bearings' | 'fasteners' | 'hydraulics' | 'safety';

export const CATEGORY_LABELS: Record<CategoryId, string> = {
    bearings: 'Industrial Bearings',
    fasteners: 'Fasteners & Hardware',
    hydraulics: 'Hydraulics',
    safety: 'Safety Gear'
};

export type PriceTier = {
    minQty: number;
    unitPrice: number;
};

export type StockStatus = 'in-stock' | 'low-stock';

export type CatalogSku = {
    sku: string;
    name: string;
    category: CategoryId;
    packSize: string;
    unitLabel: string;
    moq: number;
    unitsOnHand: number;
    stockStatus: StockStatus;
    leadTimeDays: number;
    supplier: string;
    tiers: PriceTier[];
};

export const CATALOG: CatalogSku[] = [
    {
        sku: 'SKU-4409',
        name: 'Steel Ball Bearings 6204-2RS',
        category: 'bearings',
        packSize: 'Box of 100',
        unitLabel: 'box',
        moq: 2,
        unitsOnHand: 12,
        stockStatus: 'low-stock',
        leadTimeDays: 2,
        supplier: 'Precision Bearing Co.',
        tiers: [
            { minQty: 1, unitPrice: 48.5 },
            { minQty: 10, unitPrice: 44.75 },
            { minQty: 25, unitPrice: 41.2 }
        ]
    },
    {
        sku: 'SKU-4412',
        name: 'Tapered Roller Bearing 30206',
        category: 'bearings',
        packSize: 'Box of 50',
        unitLabel: 'box',
        moq: 2,
        unitsOnHand: 340,
        stockStatus: 'in-stock',
        leadTimeDays: 3,
        supplier: 'Precision Bearing Co.',
        tiers: [
            { minQty: 1, unitPrice: 96.0 },
            { minQty: 10, unitPrice: 89.5 },
            { minQty: 30, unitPrice: 82.75 }
        ]
    },
    {
        sku: 'SKU-4417',
        name: 'Pillow Block Bearing UCP205',
        category: 'bearings',
        packSize: 'Each',
        unitLabel: 'unit',
        moq: 4,
        unitsOnHand: 86,
        stockStatus: 'in-stock',
        leadTimeDays: 2,
        supplier: 'Precision Bearing Co.',
        tiers: [
            { minQty: 1, unitPrice: 23.4 },
            { minQty: 12, unitPrice: 21.1 },
            { minQty: 40, unitPrice: 19.6 }
        ]
    },
    {
        sku: 'SKU-4423',
        name: 'Needle Roller Bearing HK2020',
        category: 'bearings',
        packSize: 'Pack of 25',
        unitLabel: 'pack',
        moq: 4,
        unitsOnHand: 510,
        stockStatus: 'in-stock',
        leadTimeDays: 4,
        supplier: 'Precision Bearing Co.',
        tiers: [
            { minQty: 1, unitPrice: 31.8 },
            { minQty: 10, unitPrice: 29.4 },
            { minQty: 30, unitPrice: 27.1 }
        ]
    },
    {
        sku: 'SKU-5102',
        name: 'Hex Bolts M10×50 A2-70',
        category: 'fasteners',
        packSize: 'Box of 200',
        unitLabel: 'box',
        moq: 5,
        unitsOnHand: 1240,
        stockStatus: 'in-stock',
        leadTimeDays: 1,
        supplier: 'FastenRight Industrial',
        tiers: [
            { minQty: 1, unitPrice: 36.75 },
            { minQty: 10, unitPrice: 33.9 },
            { minQty: 30, unitPrice: 31.25 }
        ]
    },
    {
        sku: 'SKU-5108',
        name: 'Nylon Insert Lock Nuts M10',
        category: 'fasteners',
        packSize: 'Box of 500',
        unitLabel: 'box',
        moq: 4,
        unitsOnHand: 960,
        stockStatus: 'in-stock',
        leadTimeDays: 1,
        supplier: 'FastenRight Industrial',
        tiers: [
            { minQty: 1, unitPrice: 28.6 },
            { minQty: 12, unitPrice: 26.3 },
            { minQty: 36, unitPrice: 24.45 }
        ]
    },
    {
        sku: 'SKU-5115',
        name: 'Socket Head Cap Screws M8×25',
        category: 'fasteners',
        packSize: 'Box of 100',
        unitLabel: 'box',
        moq: 5,
        unitsOnHand: 2100,
        stockStatus: 'in-stock',
        leadTimeDays: 2,
        supplier: 'FastenRight Industrial',
        tiers: [
            { minQty: 1, unitPrice: 22.9 },
            { minQty: 15, unitPrice: 20.85 },
            { minQty: 40, unitPrice: 19.3 }
        ]
    },
    {
        sku: 'SKU-5121',
        name: 'Stainless Flat Washers M12',
        category: 'fasteners',
        packSize: 'Box of 1000',
        unitLabel: 'box',
        moq: 3,
        unitsOnHand: 64,
        stockStatus: 'low-stock',
        leadTimeDays: 2,
        supplier: 'FastenRight Industrial',
        tiers: [
            { minQty: 1, unitPrice: 18.4 },
            { minQty: 10, unitPrice: 16.95 },
            { minQty: 25, unitPrice: 15.7 }
        ]
    },
    {
        sku: 'SKU-6204',
        name: 'Hydraulic Hose 2SN DN12',
        category: 'hydraulics',
        packSize: 'Roll of 50 m',
        unitLabel: 'roll',
        moq: 2,
        unitsOnHand: 38,
        stockStatus: 'in-stock',
        leadTimeDays: 5,
        supplier: 'HydraFlow Systems',
        tiers: [
            { minQty: 1, unitPrice: 142.0 },
            { minQty: 6, unitPrice: 131.5 },
            { minQty: 15, unitPrice: 122.4 }
        ]
    },
    {
        sku: 'SKU-6210',
        name: 'Quick-Connect Coupler ISO 7241-A',
        category: 'hydraulics',
        packSize: 'Pack of 10',
        unitLabel: 'pack',
        moq: 2,
        unitsOnHand: 420,
        stockStatus: 'in-stock',
        leadTimeDays: 3,
        supplier: 'HydraFlow Systems',
        tiers: [
            { minQty: 1, unitPrice: 64.25 },
            { minQty: 8, unitPrice: 59.4 },
            { minQty: 20, unitPrice: 55.1 }
        ]
    },
    {
        sku: 'SKU-6217',
        name: 'Hydraulic Filter Element HF6177',
        category: 'hydraulics',
        packSize: 'Each',
        unitLabel: 'unit',
        moq: 6,
        unitsOnHand: 9,
        stockStatus: 'low-stock',
        leadTimeDays: 4,
        supplier: 'HydraFlow Systems',
        tiers: [
            { minQty: 1, unitPrice: 27.85 },
            { minQty: 12, unitPrice: 25.6 },
            { minQty: 30, unitPrice: 23.75 }
        ]
    },
    {
        sku: 'SKU-6223',
        name: 'Gear Pump CBN-E310',
        category: 'hydraulics',
        packSize: 'Each',
        unitLabel: 'unit',
        moq: 1,
        unitsOnHand: 26,
        stockStatus: 'in-stock',
        leadTimeDays: 6,
        supplier: 'HydraFlow Systems',
        tiers: [
            { minQty: 1, unitPrice: 218.0 },
            { minQty: 4, unitPrice: 204.5 },
            { minQty: 10, unitPrice: 191.25 }
        ]
    },
    {
        sku: 'SKU-7301',
        name: 'Nitrile-Coated Work Gloves L',
        category: 'safety',
        packSize: 'Pack of 12 pairs',
        unitLabel: 'pack',
        moq: 5,
        unitsOnHand: 780,
        stockStatus: 'in-stock',
        leadTimeDays: 1,
        supplier: 'SafeGuard Supply',
        tiers: [
            { minQty: 1, unitPrice: 19.8 },
            { minQty: 15, unitPrice: 18.25 },
            { minQty: 40, unitPrice: 16.9 }
        ]
    },
    {
        sku: 'SKU-7305',
        name: 'Safety Goggles Anti-Fog Z87.1',
        category: 'safety',
        packSize: 'Box of 24',
        unitLabel: 'box',
        moq: 3,
        unitsOnHand: 15,
        stockStatus: 'low-stock',
        leadTimeDays: 2,
        supplier: 'SafeGuard Supply',
        tiers: [
            { minQty: 1, unitPrice: 54.6 },
            { minQty: 10, unitPrice: 50.4 },
            { minQty: 25, unitPrice: 46.85 }
        ]
    },
    {
        sku: 'SKU-7312',
        name: 'Hard Hat Type II Class E',
        category: 'safety',
        packSize: 'Each',
        unitLabel: 'unit',
        moq: 6,
        unitsOnHand: 210,
        stockStatus: 'in-stock',
        leadTimeDays: 2,
        supplier: 'SafeGuard Supply',
        tiers: [
            { minQty: 1, unitPrice: 32.15 },
            { minQty: 12, unitPrice: 29.7 },
            { minQty: 36, unitPrice: 27.55 }
        ]
    },
    {
        sku: 'SKU-7318',
        name: 'Ear Plugs Corded 32 dB',
        category: 'safety',
        packSize: 'Box of 200 pairs',
        unitLabel: 'box',
        moq: 4,
        unitsOnHand: 1450,
        stockStatus: 'in-stock',
        leadTimeDays: 1,
        supplier: 'SafeGuard Supply',
        tiers: [
            { minQty: 1, unitPrice: 41.3 },
            { minQty: 10, unitPrice: 38.1 },
            { minQty: 30, unitPrice: 35.4 }
        ]
    }
];

export const findSku = (query: string): CatalogSku | undefined => {
    const normalized = query.trim().toUpperCase();
    if (!normalized) return undefined;
    return CATALOG.find((item) => item.sku === normalized || item.sku === `SKU-${normalized}`);
};

export const searchSkus = (query: string, limit = 6): CatalogSku[] => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return [];
    return CATALOG.filter(
        (item) => item.sku.toLowerCase().includes(normalized) || item.name.toLowerCase().includes(normalized)
    ).slice(0, limit);
};

export const listPrice = (sku: CatalogSku): number => sku.tiers[0].unitPrice;

export const tierPriceFor = (sku: CatalogSku, quantity: number): number => {
    let price = sku.tiers[0].unitPrice;
    for (const tier of sku.tiers) {
        if (quantity >= tier.minQty) price = tier.unitPrice;
    }
    return price;
};

export const nextTierFor = (sku: CatalogSku, quantity: number): PriceTier | undefined =>
    sku.tiers.find((tier) => tier.minQty > quantity);

export const pluralUnit = (unitLabel: string, count: number): string => {
    if (count === 1) return unitLabel;
    return unitLabel === 'box' ? 'boxes' : `${unitLabel}s`;
};