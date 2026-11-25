export type OrgCurrency = 'USD' | 'EUR';

export type OrgProfile = {
    legalName: string;
    taxId: string;
    billingEmail: string;
    currency: OrgCurrency;
    address: string;
};

export const ORG_PROFILE: OrgProfile = {
    legalName: 'Acme Industrial Supply LLC',
    taxId: 'US EIN 34-1872650',
    billingEmail: 'ap@acmeindustrial.com',
    currency: 'USD',
    address: '4400 Commerce Pkwy, Cleveland, OH 44125'
};

export type TeamRole = 'buyer' | 'approver' | 'finance';

export const TEAM_ROLE_LABELS: Record<TeamRole, string> = {
    buyer: 'Buyer',
    approver: 'Procurement Approver',
    finance: 'Finance Admin'
};

export type TeamMember = {
    id: string;
    name: string;
    email: string;
    role: TeamRole;
    approvalLimit: number;
    status: 'active' | 'invited';
};

export const TEAM_MEMBERS: TeamMember[] = [
    {
        id: 'tm-01',
        name: 'Maya Chen',
        email: 'maya.chen@acmeindustrial.com',
        role: 'buyer',
        approvalLimit: 2500,
        status: 'active'
    },
    {
        id: 'tm-02',
        name: 'Priya Nair',
        email: 'priya.nair@acmeindustrial.com',
        role: 'approver',
        approvalLimit: 25000,
        status: 'active'
    },
    {
        id: 'tm-03',
        name: 'Daniel Okafor',
        email: 'daniel.okafor@acmeindustrial.com',
        role: 'finance',
        approvalLimit: 100000,
        status: 'active'
    },
    {
        id: 'tm-04',
        name: 'Sofia Reyes',
        email: 'sofia.reyes@acmeindustrial.com',
        role: 'buyer',
        approvalLimit: 2500,
        status: 'invited'
    }
];

export type Warehouse = {
    id: string;
    label: string;
    dock: string;
    address: string;
    contact: string;
    isDefault: boolean;
};

export const WAREHOUSES: Warehouse[] = [
    {
        id: 'wh-dock-4',
        label: 'Dock 4 · Heavy Freight',
        dock: 'Dock 4',
        address: '4400 Commerce Pkwy, Dock 4, Cleveland, OH 44125',
        contact: 'Receiving lead · R. Alvarez · ext. 214',
        isDefault: true
    },
    {
        id: 'wh-dock-1',
        label: 'Dock 1 · Safety & MRO',
        dock: 'Dock 1',
        address: '4400 Commerce Pkwy, Dock 1, Cleveland, OH 44125',
        contact: 'Receiving lead · T. Brooks · ext. 208',
        isDefault: false
    },
    {
        id: 'wh-dock-2',
        label: 'Dock 2 · Fastener Bay',
        dock: 'Dock 2',
        address: '4402 Commerce Pkwy, Dock 2, Cleveland, OH 44125',
        contact: 'Receiving lead · K. Osei · ext. 221',
        isDefault: false
    }
];