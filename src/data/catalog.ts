export type CategoryId = 'bearings' | 'fasteners' | 'hydraulics' | 'electrical' | 'safety';

export const CATEGORY_LABELS: Record<CategoryId, string> = {
    bearings: 'Industrial Bearings',
    fasteners: 'Fasteners & Hardware',
    hydraulics: 'Hydraulics',
    electrical: 'Electrical & Controls',
    safety: 'Safety Gear'
};

export type PriceTier = {
    minQty: number;
    unitPrice: number;
};

export type StockStatus = 'in-stock' | 'low-stock';

export type SkuSpecs = {
    dimensions: string;
    material: string;
    standard: string;
    weight: string;
};

export type CatalogSku = {
    sku: string;
    name: string;
    category: CategoryId;
    manufacturer: string;
    packSize: string;
    unitLabel: string;
    moq: number;
    unitsOnHand: number;
    stockStatus: StockStatus;
    backorderable: boolean;
    leadTimeDays: number;
    supplier: string;
    specs: SkuSpecs;
    tiers: PriceTier[];
};

export const CATALOG: CatalogSku[] = [
    {
        sku: 'SKU-4409',
        name: 'Steel Ball Bearings 6204-2RS',
        category: 'bearings',
        manufacturer: 'SKF Industrial',
        packSize: 'Box of 100',
        unitLabel: 'box',
        moq: 2,
        unitsOnHand: 12,
        stockStatus: 'low-stock',
        backorderable: true,
        leadTimeDays: 2,
        supplier: 'Precision Bearing Co.',
        specs: {
            dimensions: '20 × 47 × 14 mm bore/OD/width',
            material: 'AISI 52100 chrome steel, NBR seals',
            standard: 'ISO 15:2017, ABEC-1',
            weight: '0.106 kg each'
        },
        tiers: [
            { minQty: 1, unitPrice: 48.5 },
            { minQty: 10, unitPrice: 44.75 },
            { minQty: 25, unitPrice: 41.2 }
        ]
    },
    {
        sku: 'SKU-8821',
        name: 'Deep Groove Ball Bearing 6205-2RS',
        category: 'bearings',
        manufacturer: 'SKF Industrial',
        packSize: 'Box of 20',
        unitLabel: 'box',
        moq: 2,
        unitsOnHand: 1420,
        stockStatus: 'in-stock',
        backorderable: true,
        leadTimeDays: 2,
        supplier: 'Precision Bearing Co.',
        specs: {
            dimensions: '25 × 52 × 15 mm bore/OD/width',
            material: 'AISI 52100 chrome steel, NBR seals',
            standard: 'ISO 15:2017, C3 clearance',
            weight: '0.128 kg each'
        },
        tiers: [
            { minQty: 1, unitPrice: 48.0 },
            { minQty: 10, unitPrice: 42.5 },
            { minQty: 50, unitPrice: 37.0 }
        ]
    },
    {
        sku: 'SKU-4412',
        name: 'Tapered Roller Bearing 30206',
        category: 'bearings',
        manufacturer: 'Timken Company',
        packSize: 'Box of 50',
        unitLabel: 'box',
        moq: 2,
        unitsOnHand: 340,
        stockStatus: 'in-stock',
        backorderable: true,
        leadTimeDays: 3,
        supplier: 'Precision Bearing Co.',
        specs: {
            dimensions: '30 × 62 × 17.25 mm',
            material: 'Case-carburized bearing steel',
            standard: 'ISO 355, metric series 302',
            weight: '0.232 kg each'
        },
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
        manufacturer: 'NTN Bearing Corp',
        packSize: 'Each',
        unitLabel: 'unit',
        moq: 4,
        unitsOnHand: 86,
        stockStatus: 'in-stock',
        backorderable: true,
        leadTimeDays: 2,
        supplier: 'Precision Bearing Co.',
        specs: {
            dimensions: '25 mm bore, 140 mm housing length',
            material: 'Cast iron housing, chrome steel insert',
            standard: 'JIS B 1559, set-screw lock',
            weight: '0.62 kg each'
        },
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
        manufacturer: 'Schaeffler Group',
        packSize: 'Pack of 25',
        unitLabel: 'pack',
        moq: 4,
        unitsOnHand: 510,
        stockStatus: 'in-stock',
        backorderable: false,
        leadTimeDays: 4,
        supplier: 'Precision Bearing Co.',
        specs: {
            dimensions: '20 × 26 × 20 mm',
            material: 'Drawn cup, hardened carbon steel',
            standard: 'DIN 618-1',
            weight: '0.021 kg each'
        },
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
        manufacturer: 'Bossard Group',
        packSize: 'Box of 200',
        unitLabel: 'box',
        moq: 5,
        unitsOnHand: 1240,
        stockStatus: 'in-stock',
        backorderable: true,
        leadTimeDays: 1,
        supplier: 'FastenRight Industrial',
        specs: {
            dimensions: 'M10 × 50 mm, 1.5 mm pitch',
            material: 'A2-70 stainless steel (304)',
            standard: 'ISO 4017 / DIN 933',
            weight: '3.1 kg per box'
        },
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
        manufacturer: 'Würth Group',
        packSize: 'Box of 500',
        unitLabel: 'box',
        moq: 4,
        unitsOnHand: 960,
        stockStatus: 'in-stock',
        backorderable: true,
        leadTimeDays: 1,
        supplier: 'FastenRight Industrial',
        specs: {
            dimensions: 'M10, 8 mm height',
            material: 'Zinc-plated steel, PA66 insert',
            standard: 'ISO 10511 / DIN 985',
            weight: '2.4 kg per box'
        },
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
        manufacturer: 'Illinois Tool Works',
        packSize: 'Box of 100',
        unitLabel: 'box',
        moq: 5,
        unitsOnHand: 2100,
        stockStatus: 'in-stock',
        backorderable: false,
        leadTimeDays: 2,
        supplier: 'FastenRight Industrial',
        specs: {
            dimensions: 'M8 × 25 mm, 1.25 mm pitch',
            material: '12.9 alloy steel, black oxide',
            standard: 'ISO 4762 / DIN 912',
            weight: '1.2 kg per box'
        },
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
        manufacturer: 'Fastenal',
        packSize: 'Box of 1000',
        unitLabel: 'box',
        moq: 3,
        unitsOnHand: 64,
        stockStatus: 'low-stock',
        backorderable: true,
        leadTimeDays: 2,
        supplier: 'FastenRight Industrial',
        specs: {
            dimensions: '13 × 24 × 2.5 mm',
            material: 'A2 stainless steel (304)',
            standard: 'ISO 7089 / DIN 125',
            weight: '4.0 kg per box'
        },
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
        manufacturer: 'Parker Hannifin',
        packSize: 'Roll of 50 m',
        unitLabel: 'roll',
        moq: 2,
        unitsOnHand: 38,
        stockStatus: 'in-stock',
        backorderable: true,
        leadTimeDays: 5,
        supplier: 'HydraFlow Systems',
        specs: {
            dimensions: 'DN12 (1/2 in) ID, 20.6 mm OD',
            material: '2-wire braid, NBR tube, neoprene cover',
            standard: 'EN 853 2SN, 27.5 MPa WP',
            weight: '14.5 kg per roll'
        },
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
        manufacturer: 'Bosch Rexroth',
        packSize: 'Pack of 10',
        unitLabel: 'pack',
        moq: 2,
        unitsOnHand: 420,
        stockStatus: 'in-stock',
        backorderable: false,
        leadTimeDays: 3,
        supplier: 'HydraFlow Systems',
        specs: {
            dimensions: '1/2 in body, 12.5 mm flow bore',
            material: 'Zinc-plated carbon steel, NBR seals',
            standard: 'ISO 7241 series A',
            weight: '1.8 kg per pack'
        },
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
        manufacturer: 'Donaldson',
        packSize: 'Each',
        unitLabel: 'unit',
        moq: 6,
        unitsOnHand: 9,
        stockStatus: 'low-stock',
        backorderable: true,
        leadTimeDays: 4,
        supplier: 'HydraFlow Systems',
        specs: {
            dimensions: '93 mm OD × 178 mm height',
            material: '10 µm glass-fiber media, steel end caps',
            standard: 'ISO 16889 multi-pass tested',
            weight: '0.34 kg each'
        },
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
        manufacturer: 'Casappa',
        packSize: 'Each',
        unitLabel: 'unit',
        moq: 1,
        unitsOnHand: 26,
        stockStatus: 'in-stock',
        backorderable: true,
        leadTimeDays: 6,
        supplier: 'HydraFlow Systems',
        specs: {
            dimensions: '10 cc/rev, SAE A 2-bolt mount',
            material: 'Aluminum body, hardened steel gears',
            standard: 'SAE J744, 21 MPa rated',
            weight: '2.9 kg each'
        },
        tiers: [
            { minQty: 1, unitPrice: 218.0 },
            { minQty: 4, unitPrice: 204.5 },
            { minQty: 10, unitPrice: 191.25 }
        ]
    },
    {
        sku: 'SKU-8102',
        name: 'Contactor 3-Pole 25A AC-3',
        category: 'electrical',
        manufacturer: 'ABB',
        packSize: 'Each',
        unitLabel: 'unit',
        moq: 2,
        unitsOnHand: 310,
        stockStatus: 'in-stock',
        backorderable: true,
        leadTimeDays: 3,
        supplier: 'VoltEdge Controls',
        specs: {
            dimensions: '45 × 86 × 97 mm, 35 mm DIN rail',
            material: 'Polycarbonate housing, AgSnO2 contacts',
            standard: 'IEC 60947-4-1, 24 V DC coil',
            weight: '0.38 kg each'
        },
        tiers: [
            { minQty: 1, unitPrice: 58.9 },
            { minQty: 8, unitPrice: 54.2 },
            { minQty: 24, unitPrice: 49.75 }
        ]
    },
    {
        sku: 'SKU-8117',
        name: 'DIN Rail Relay 24VDC 2CO',
        category: 'electrical',
        manufacturer: 'Omron',
        packSize: 'Pack of 10',
        unitLabel: 'pack',
        moq: 3,
        unitsOnHand: 640,
        stockStatus: 'in-stock',
        backorderable: false,
        leadTimeDays: 2,
        supplier: 'VoltEdge Controls',
        specs: {
            dimensions: '15.8 × 88 × 62 mm slim profile',
            material: 'PA66 housing, AgNi contacts',
            standard: 'IEC 61810-1, 6 A 250 V AC',
            weight: '0.55 kg per pack'
        },
        tiers: [
            { minQty: 1, unitPrice: 72.4 },
            { minQty: 10, unitPrice: 66.8 },
            { minQty: 30, unitPrice: 61.5 }
        ]
    },
    {
        sku: 'SKU-8124',
        name: 'Inductive Proximity Sensor M18',
        category: 'electrical',
        manufacturer: 'Siemens',
        packSize: 'Each',
        unitLabel: 'unit',
        moq: 4,
        unitsOnHand: 185,
        stockStatus: 'in-stock',
        backorderable: true,
        leadTimeDays: 4,
        supplier: 'VoltEdge Controls',
        specs: {
            dimensions: 'M18 × 1 mm, 8 mm sensing range',
            material: 'Nickel-plated brass, PBT face',
            standard: 'IEC 60947-5-2, PNP NO, IP67',
            weight: '0.07 kg each'
        },
        tiers: [
            { minQty: 1, unitPrice: 34.6 },
            { minQty: 12, unitPrice: 31.9 },
            { minQty: 36, unitPrice: 29.25 }
        ]
    },
    {
        sku: 'SKU-8131',
        name: 'Motor Protection Breaker 4–6.3A',
        category: 'electrical',
        manufacturer: 'Eaton',
        packSize: 'Each',
        unitLabel: 'unit',
        moq: 2,
        unitsOnHand: 18,
        stockStatus: 'low-stock',
        backorderable: true,
        leadTimeDays: 5,
        supplier: 'VoltEdge Controls',
        specs: {
            dimensions: '45 × 90 × 78 mm, 35 mm DIN rail',
            material: 'Thermoplastic housing, bimetal trip',
            standard: 'IEC 60947-2, 100 kA @ 400 V',
            weight: '0.31 kg each'
        },
        tiers: [
            { minQty: 1, unitPrice: 86.5 },
            { minQty: 6, unitPrice: 79.9 },
            { minQty: 18, unitPrice: 73.4 }
        ]
    },
    {
        sku: 'SKU-7301',
        name: 'Nitrile-Coated Work Gloves L',
        category: 'safety',
        manufacturer: '3M',
        packSize: 'Pack of 12 pairs',
        unitLabel: 'pack',
        moq: 5,
        unitsOnHand: 780,
        stockStatus: 'in-stock',
        backorderable: true,
        leadTimeDays: 1,
        supplier: 'SafeGuard Supply',
        specs: {
            dimensions: 'Size L / 9, 240 mm length',
            material: 'Nylon liner, nitrile palm coat',
            standard: 'EN 388:2016 4131X',
            weight: '0.72 kg per pack'
        },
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
        manufacturer: 'Honeywell',
        packSize: 'Box of 24',
        unitLabel: 'box',
        moq: 3,
        unitsOnHand: 15,
        stockStatus: 'low-stock',
        backorderable: true,
        leadTimeDays: 2,
        supplier: 'SafeGuard Supply',
        specs: {
            dimensions: 'One size, adjustable strap',
            material: 'Polycarbonate lens, PVC frame',
            standard: 'ANSI Z87.1+ D3 splash rated',
            weight: '2.2 kg per box'
        },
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
        manufacturer: 'MSA Safety',
        packSize: 'Each',
        unitLabel: 'unit',
        moq: 6,
        unitsOnHand: 210,
        stockStatus: 'in-stock',
        backorderable: false,
        leadTimeDays: 2,
        supplier: 'SafeGuard Supply',
        specs: {
            dimensions: '6.5–8 in ratchet suspension',
            material: 'HDPE shell, EPS foam liner',
            standard: 'ANSI Z89.1 Type II Class E',
            weight: '0.44 kg each'
        },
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
        manufacturer: 'Uvex',
        packSize: 'Box of 200 pairs',
        unitLabel: 'box',
        moq: 4,
        unitsOnHand: 1450,
        stockStatus: 'in-stock',
        backorderable: true,
        leadTimeDays: 1,
        supplier: 'SafeGuard Supply',
        specs: {
            dimensions: 'One size foam, 900 mm cord',
            material: 'Low-pressure PU foam',
            standard: 'ANSI S3.19, NRR 32 dB',
            weight: '1.1 kg per box'
        },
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
        (item) =>
            item.sku.toLowerCase().includes(normalized) ||
            item.name.toLowerCase().includes(normalized) ||
            item.manufacturer.toLowerCase().includes(normalized)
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