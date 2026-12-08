export type ShipmentStatus = 'in-transit' | 'out-for-delivery' | 'awaiting-receiving' | 'delivered';

export const SHIPMENT_STATUS_LABELS: Record<ShipmentStatus, string> = {
    'in-transit': 'In Transit',
    'out-for-delivery': 'Out for Delivery',
    'awaiting-receiving': 'Awaiting Receiving',
    delivered: 'Delivered'
};

export type MilestoneStep = 'dispatched' | 'hub' | 'out' | 'delivered';

export const MILESTONE_LABELS: Record<MilestoneStep, string> = {
    dispatched: 'Dispatched',
    hub: 'At Regional Hub',
    out: 'Out for Delivery',
    delivered: 'Delivered'
};

export type ShipmentMilestone = {
    step: MilestoneStep;
    at: string | null;
    location: string;
};

export type ShipmentLine = {
    sku: string;
    ordered: number;
    shipped: number;
};

export type ReceivingCondition = 'good' | 'damaged' | 'short';

export const RECEIVING_CONDITION_LABELS: Record<ReceivingCondition, string> = {
    good: 'Good Condition',
    damaged: 'Damaged',
    short: 'Short'
};

export type Shipment = {
    id: string;
    poId: string;
    supplier: string;
    carrier: string;
    service: string;
    tracking: string;
    origin: string;
    destination: string;
    pallets: number;
    weightKg: number;
    eta: string;
    deliveredOn?: string;
    status: ShipmentStatus;
    lines: ShipmentLine[];
    milestones: ShipmentMilestone[];
    receiver?: string;
    condition?: ReceivingCondition;
    receivingNote?: string;
};

export const SHIPMENTS_NOW = new Date('2026-11-24T09:30:00');

export const SEED_SHIPMENTS: Shipment[] = [
    {
        id: 'SHP-2026-3091',
        poId: 'PO-2026-0148',
        supplier: 'Precision Bearing Co.',
        carrier: 'DHL Freight',
        service: 'LTL · Liftgate delivery',
        tracking: '9948271042',
        origin: 'Precision Bearing Co. · Dispatch Hub, Pittsburgh PA',
        destination: 'Dock 4 · Heavy Freight, 4400 Commerce Pkwy, Cleveland OH',
        pallets: 4,
        weightKg: 620,
        eta: '2026-11-25',
        status: 'in-transit',
        lines: [
            { sku: 'SKU-4409', ordered: 120, shipped: 120 },
            { sku: 'SKU-4412', ordered: 150, shipped: 150 },
            { sku: 'SKU-4417', ordered: 200, shipped: 200 },
            { sku: 'SKU-4423', ordered: 120, shipped: 120 }
        ],
        milestones: [
            { step: 'dispatched', at: '2026-11-21T08:40', location: 'Pittsburgh PA · Carrier pickup scanned' },
            { step: 'hub', at: '2026-11-23T14:15', location: 'DHL Regional Hub, Toledo OH' },
            { step: 'out', at: null, location: 'Final-mile terminal, Cleveland OH' },
            { step: 'delivered', at: null, location: 'Dock 4 · Heavy Freight, Cleveland OH' }
        ]
    },
    {
        id: 'SHP-2026-3090',
        poId: 'PO-2026-0146',
        supplier: 'HydraFlow Systems',
        carrier: 'FedEx Freight',
        service: 'LTL · Split shipment 1 of 2',
        tracking: '7712049358',
        origin: 'HydraFlow Systems · Freight Terminal, Milwaukee WI',
        destination: 'Dock 4 · Heavy Freight, 4400 Commerce Pkwy, Cleveland OH',
        pallets: 3,
        weightKg: 480,
        eta: '2026-11-27',
        status: 'in-transit',
        lines: [
            { sku: 'SKU-6204', ordered: 80, shipped: 80 },
            { sku: 'SKU-6210', ordered: 100, shipped: 100 },
            { sku: 'SKU-6217', ordered: 120, shipped: 60 },
            { sku: 'SKU-6223', ordered: 60, shipped: 0 }
        ],
        milestones: [
            { step: 'dispatched', at: '2026-11-22T09:10', location: 'Milwaukee WI · Carrier pickup scanned' },
            { step: 'hub', at: '2026-11-24T06:50', location: 'FedEx Freight Hub, Indianapolis IN' },
            { step: 'out', at: null, location: 'Final-mile terminal, Cleveland OH' },
            { step: 'delivered', at: null, location: 'Dock 4 · Heavy Freight, Cleveland OH' }
        ]
    },
    {
        id: 'SHP-2026-3089',
        poId: 'PO-2026-0143',
        supplier: 'FastenRight Industrial',
        carrier: 'XPO Logistics',
        service: 'LTL · Split shipment 1 of 2',
        tracking: '5583017264',
        origin: 'FastenRight Industrial · DC 2, Columbus OH',
        destination: 'Dock 2 · Fastener Bay, 4402 Commerce Pkwy, Cleveland OH',
        pallets: 2,
        weightKg: 340,
        eta: '2026-11-24',
        status: 'out-for-delivery',
        lines: [
            { sku: 'SKU-5102', ordered: 120, shipped: 120 },
            { sku: 'SKU-5108', ordered: 100, shipped: 100 },
            { sku: 'SKU-5115', ordered: 150, shipped: 60 },
            { sku: 'SKU-5121', ordered: 60, shipped: 0 }
        ],
        milestones: [
            { step: 'dispatched', at: '2026-11-19T10:25', location: 'Columbus OH · Carrier pickup scanned' },
            { step: 'hub', at: '2026-11-21T16:40', location: 'XPO Regional Terminal, Columbus OH' },
            { step: 'out', at: '2026-11-24T06:05', location: 'XPO Final-Mile, Cleveland OH · Stop 3 of 9' },
            { step: 'delivered', at: null, location: 'Dock 2 · Fastener Bay, Cleveland OH' }
        ]
    },
    {
        id: 'SHP-2026-3088',
        poId: 'PO-2026-0145',
        supplier: 'SafeGuard Supply',
        carrier: 'UPS Supply Chain',
        service: 'LTL · Appointment delivery',
        tracking: '1Z884W2091',
        origin: 'SafeGuard Supply · Distribution Center, Dayton OH',
        destination: 'Dock 1 · Safety & MRO, 4400 Commerce Pkwy, Cleveland OH',
        pallets: 2,
        weightKg: 265,
        eta: '2026-11-23',
        status: 'awaiting-receiving',
        lines: [
            { sku: 'SKU-7301', ordered: 40, shipped: 40 },
            { sku: 'SKU-7305', ordered: 25, shipped: 25 },
            { sku: 'SKU-7312', ordered: 36, shipped: 36 },
            { sku: 'SKU-7318', ordered: 30, shipped: 30 }
        ],
        milestones: [
            { step: 'dispatched', at: '2026-11-18T07:55', location: 'Dayton OH · Carrier pickup scanned' },
            { step: 'hub', at: '2026-11-20T11:30', location: 'UPS Supply Chain Hub, Columbus OH' },
            { step: 'out', at: '2026-11-23T07:30', location: 'UPS Final-Mile, Cleveland OH' },
            { step: 'delivered', at: null, location: 'Trailer at Dock 1 · POD pending count-back' }
        ]
    },
    {
        id: 'SHP-2026-3087',
        poId: 'PO-2026-0144',
        supplier: 'Precision Bearing Co.',
        carrier: 'DHL Freight',
        service: 'LTL · Standard',
        tracking: '9948106533',
        origin: 'Precision Bearing Co. · Dispatch Hub, Pittsburgh PA',
        destination: 'Dock 4 · Heavy Freight, 4400 Commerce Pkwy, Cleveland OH',
        pallets: 2,
        weightKg: 310,
        eta: '2026-11-12',
        deliveredOn: '2026-11-12',
        status: 'delivered',
        receiver: 'R. Alvarez',
        condition: 'good',
        lines: [
            { sku: 'SKU-4409', ordered: 50, shipped: 50 },
            { sku: 'SKU-4412', ordered: 60, shipped: 60 },
            { sku: 'SKU-4417', ordered: 80, shipped: 80 }
        ],
        milestones: [
            { step: 'dispatched', at: '2026-11-09T08:20', location: 'Pittsburgh PA · Carrier pickup scanned' },
            { step: 'hub', at: '2026-11-10T15:05', location: 'DHL Regional Hub, Toledo OH' },
            { step: 'out', at: '2026-11-12T06:40', location: 'Final-mile terminal, Cleveland OH' },
            { step: 'delivered', at: '2026-11-12T13:22', location: 'Dock 4 · Signed by R. Alvarez' }
        ]
    },
    {
        id: 'SHP-2026-3086',
        poId: 'PO-2026-0141',
        supplier: 'SafeGuard Supply',
        carrier: 'FedEx Freight',
        service: 'LTL · Standard',
        tracking: '7711820467',
        origin: 'SafeGuard Supply · Distribution Center, Dayton OH',
        destination: 'Dock 1 · Safety & MRO, 4400 Commerce Pkwy, Cleveland OH',
        pallets: 3,
        weightKg: 415,
        eta: '2026-11-04',
        deliveredOn: '2026-11-04',
        status: 'delivered',
        receiver: 'T. Brooks',
        condition: 'good',
        lines: [
            { sku: 'SKU-7301', ordered: 80, shipped: 80 },
            { sku: 'SKU-7312', ordered: 60, shipped: 60 },
            { sku: 'SKU-7318', ordered: 50, shipped: 50 }
        ],
        milestones: [
            { step: 'dispatched', at: '2026-10-31T09:00', location: 'Dayton OH · Carrier pickup scanned' },
            { step: 'hub', at: '2026-11-02T12:45', location: 'FedEx Freight Hub, Columbus OH' },
            { step: 'out', at: '2026-11-04T06:15', location: 'FedEx Final-Mile, Cleveland OH' },
            { step: 'delivered', at: '2026-11-04T11:08', location: 'Dock 1 · Signed by T. Brooks' }
        ]
    },
    {
        id: 'SHP-2026-3085',
        poId: 'PO-2026-0140',
        supplier: 'SafeGuard Supply',
        carrier: 'UPS Supply Chain',
        service: 'LTL · Split shipment 1 of 2',
        tracking: '1Z884W1775',
        origin: 'SafeGuard Supply · Distribution Center, Dayton OH',
        destination: 'Dock 1 · Safety & MRO, 4400 Commerce Pkwy, Cleveland OH',
        pallets: 2,
        weightKg: 240,
        eta: '2026-10-30',
        deliveredOn: '2026-10-30',
        status: 'delivered',
        receiver: 'T. Brooks',
        condition: 'short',
        receivingNote: '30 units of SKU-7305 short-shipped. Balance moved to split shipment 2; claim SR-4471 filed with carrier.',
        lines: [
            { sku: 'SKU-7301', ordered: 60, shipped: 60 },
            { sku: 'SKU-7318', ordered: 40, shipped: 40 },
            { sku: 'SKU-7305', ordered: 30, shipped: 0 }
        ],
        milestones: [
            { step: 'dispatched', at: '2026-10-27T08:35', location: 'Dayton OH · Carrier pickup scanned' },
            { step: 'hub', at: '2026-10-28T17:20', location: 'UPS Supply Chain Hub, Columbus OH' },
            { step: 'out', at: '2026-10-30T06:50', location: 'UPS Final-Mile, Cleveland OH' },
            { step: 'delivered', at: '2026-10-30T14:47', location: 'Dock 1 · Signed by T. Brooks · Short noted' }
        ]
    },
    {
        id: 'SHP-2026-3084',
        poId: 'PO-2026-0137',
        supplier: 'Precision Bearing Co.',
        carrier: 'XPO Logistics',
        service: 'LTL · Standard',
        tracking: '5582904138',
        origin: 'Precision Bearing Co. · Dispatch Hub, Pittsburgh PA',
        destination: 'Dock 4 · Heavy Freight, 4400 Commerce Pkwy, Cleveland OH',
        pallets: 2,
        weightKg: 295,
        eta: '2026-10-20',
        deliveredOn: '2026-10-20',
        status: 'delivered',
        receiver: 'R. Alvarez',
        condition: 'good',
        lines: [
            { sku: 'SKU-4412', ordered: 80, shipped: 80 },
            { sku: 'SKU-4423', ordered: 60, shipped: 60 },
            { sku: 'SKU-8821', ordered: 40, shipped: 40 }
        ],
        milestones: [
            { step: 'dispatched', at: '2026-10-16T09:30', location: 'Pittsburgh PA · Carrier pickup scanned' },
            { step: 'hub', at: '2026-10-18T13:10', location: 'XPO Regional Terminal, Toledo OH' },
            { step: 'out', at: '2026-10-20T06:20', location: 'XPO Final-Mile, Cleveland OH' },
            { step: 'delivered', at: '2026-10-20T10:55', location: 'Dock 4 · Signed by R. Alvarez' }
        ]
    }
];

export const shipmentOrdered = (shipment: Shipment): number =>
    shipment.lines.reduce((sum, line) => sum + line.ordered, 0);

export const shipmentShipped = (shipment: Shipment): number =>
    shipment.lines.reduce((sum, line) => sum + line.shipped, 0);

export const shipmentBackorder = (shipment: Shipment): number =>
    shipment.lines.reduce((sum, line) => sum + Math.max(0, line.ordered - line.shipped), 0);

export const isPartialShipment = (shipment: Shipment): boolean => shipmentBackorder(shipment) > 0;

export const isActiveFreight = (shipment: Shipment): boolean =>
    shipment.status === 'in-transit' || shipment.status === 'out-for-delivery';

export const isArrivingWithin48h = (shipment: Shipment, now: Date = SHIPMENTS_NOW): boolean => {
    if (shipment.status === 'delivered' || shipment.status === 'awaiting-receiving') return false;
    const eta = new Date(`${shipment.eta}T23:59:59`).getTime();
    return eta <= now.getTime() + 48 * 60 * 60 * 1000;
};

export const daysUntilEta = (shipment: Shipment, now: Date = SHIPMENTS_NOW): number => {
    const etaDay = new Date(`${shipment.eta}T00:00:00`).getTime();
    const nowDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    return Math.round((etaDay - nowDay) / (24 * 60 * 60 * 1000));
};