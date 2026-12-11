export type PermissionModuleId = 'catalog' | 'orders' | 'billing' | 'partners' | 'org';

export type PermissionDefinition = {
    key: string;
    label: string;
    description: string;
};

export type PermissionModule = {
    id: PermissionModuleId;
    label: string;
    permissions: PermissionDefinition[];
};

export const PERMISSION_MODULES: PermissionModule[] = [
    {
        id: 'catalog',
        label: 'Catalog & Inventory',
        permissions: [
            {
                key: 'catalog.view',
                label: 'View catalog',
                description: 'View wholesale catalog & tier pricing'
            },
            {
                key: 'catalog.manage',
                label: 'Manage catalog',
                description: 'Create/edit SKUs, stock counts & price breaks (supplier side)'
            }
        ]
    },
    {
        id: 'orders',
        label: 'Purchase Orders & Quick Order',
        permissions: [
            {
                key: 'orders.view',
                label: 'View orders',
                description: 'View company purchase orders'
            },
            {
                key: 'orders.create',
                label: 'Create orders',
                description: 'Submit orders via Quick Order Matrix & Catalog'
            },
            {
                key: 'orders.approve',
                label: 'Approve orders',
                description: 'Approve pending orders exceeding junior buyer limits'
            },
            {
                key: 'orders.cancel',
                label: 'Cancel orders',
                description: 'Cancel or dispute active purchase orders'
            }
        ]
    },
    {
        id: 'billing',
        label: 'Billing & Credit',
        permissions: [
            {
                key: 'billing.view',
                label: 'View billing',
                description: 'View invoices, statements & credit line utilization'
            },
            {
                key: 'billing.pay',
                label: 'Submit payments',
                description: 'Submit wire/ACH payment references & export statements'
            }
        ]
    },
    {
        id: 'partners',
        label: 'Trading Partners',
        permissions: [
            {
                key: 'partners.view',
                label: 'View partners',
                description: 'View approved suppliers & SLA metrics'
            },
            {
                key: 'partners.manage',
                label: 'Manage partners',
                description: 'Invite new partners & negotiate payment terms'
            }
        ]
    },
    {
        id: 'org',
        label: 'Organization & Team',
        permissions: [
            {
                key: 'org.users.manage',
                label: 'Manage users',
                description: 'Invite team members & assign tenant roles'
            },
            {
                key: 'org.roles.manage',
                label: 'Manage roles',
                description: 'Create and edit custom tenant roles & permissions'
            },
            {
                key: 'org.settings.manage',
                label: 'Manage settings',
                description: 'Edit company VAT/Tax ID & receiving warehouses'
            }
        ]
    }
];

export const ALL_PERMISSION_KEYS: string[] = PERMISSION_MODULES.flatMap((module) =>
    module.permissions.map((permission) => permission.key)
);

export const TOTAL_PERMISSIONS = ALL_PERMISSION_KEYS.length;