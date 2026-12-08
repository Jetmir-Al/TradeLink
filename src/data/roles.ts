export type RoleKind = 'system' | 'custom';

export type TenantRole = {
    id: string;
    name: string;
    description: string;
    kind: RoleKind;
    permissions: string[];
    memberCount: number;
};

export const TENANT_ROLES: TenantRole[] = [
    {
        id: 'role-admin',
        name: 'Admin',
        description: 'Full tenant control across every module, including team, roles, and billing.',
        kind: 'system',
        permissions: [
            'catalog.view',
            'catalog.manage',
            'orders.view',
            'orders.create',
            'orders.approve',
            'orders.cancel',
            'billing.view',
            'billing.pay',
            'partners.view',
            'partners.manage',
            'org.users.manage',
            'org.roles.manage',
            'org.settings.manage'
        ],
        memberCount: 1
    },
    {
        id: 'role-buyer',
        name: 'Buyer',
        description: 'Builds and submits orders within an approval limit; no billing or admin access.',
        kind: 'system',
        permissions: ['catalog.view', 'orders.view', 'orders.create', 'partners.view'],
        memberCount: 2
    },
    {
        id: 'role-approver',
        name: 'Approver',
        description: 'Reviews and approves pending orders above buyer limits; can cancel active POs.',
        kind: 'system',
        permissions: [
            'catalog.view',
            'orders.view',
            'orders.create',
            'orders.approve',
            'orders.cancel',
            'billing.view',
            'partners.view'
        ],
        memberCount: 1
    },
    {
        id: 'role-finance',
        name: 'Finance',
        description: 'Manages invoices, credit line, and wire/ACH payments; read-only on orders.',
        kind: 'system',
        permissions: ['orders.view', 'billing.view', 'billing.pay', 'partners.view'],
        memberCount: 1
    },
    {
        id: 'role-warehouse',
        name: 'Warehouse Manager',
        description: 'Monitors inbound shipments and stock levels; cannot submit or approve orders.',
        kind: 'custom',
        permissions: ['catalog.view', 'orders.view', 'partners.view'],
        memberCount: 0
    }
];