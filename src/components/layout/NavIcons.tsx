import type { ReactNode } from 'react';

export type NavIconProps = {
    size?: number;
    className?: string;
};

const Svg = ({ size = 20, className, children }: NavIconProps & { children: ReactNode }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
        focusable="false"
    >
        {children}
    </svg>
);

export const IconDashboard = (props: NavIconProps) => (
    <Svg {...props}>
        <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
        <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
        <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
        <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
    </Svg>
);

export const IconCatalog = (props: NavIconProps) => (
    <Svg {...props}>
        <path d="M4.5 4.5h15v15h-15z" />
        <path d="M4.5 9.5h15" />
        <path d="M9 9.5v10" />
        <path d="M13.5 12.5h3.5M13.5 15.5h3.5" />
    </Svg>
);

export const IconQuickOrder = (props: NavIconProps) => (
    <Svg {...props}>
        <path d="M3.5 5.5h17v13h-17z" />
        <path d="M3.5 10h17M9.5 10v8.5M15.5 10v8.5" />
    </Svg>
);

export const IconPurchaseOrders = (props: NavIconProps) => (
    <Svg {...props}>
        <path d="M9 4.5h6M10 4.5v-1h4v1" />
        <path d="M6.5 5.5h-1a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-11a2 2 0 0 0-2-2h-1" />
        <path d="M8.5 11h7M8.5 15h4.5" />
    </Svg>
);

export const IconPartners = (props: NavIconProps) => (
    <Svg {...props}>
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 19.5a5.5 5.5 0 0 1 11 0" />
        <path d="M16 5.6a3 3 0 0 1 0 5.8" />
        <path d="M17.5 19.5a5.5 5.5 0 0 0-2-4.2" />
    </Svg>
);

export const IconInvoices = (props: NavIconProps) => (
    <Svg {...props}>
        <path d="M6 3.5h8l4 4v13H6z" />
        <path d="M14 3.5v4h4" />
        <path d="M9 12.5h6M9 16.5h4" />
    </Svg>
);

export const IconSettings = (props: NavIconProps) => (
    <Svg {...props}>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 3.5v2.4M12 18.1v2.4M20.5 12h-2.4M5.9 12H3.5M18 6l-1.7 1.7M7.7 16.3 6 18M18 18l-1.7-1.7M7.7 7.7 6 6" />
    </Svg>
);

export const IconHelp = (props: NavIconProps) => (
    <Svg {...props}>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M9.6 9.4a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 1.9-2.4 3.5" />
        <path d="M12 17.2h.01" />
    </Svg>
);

export const IconRailToggle = (props: NavIconProps) => (
    <Svg {...props}>
        <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
        <path d="M9.5 4.5v15" />
        <path d="m15 10-2 2 2 2" />
    </Svg>
);

export const IconMenu = (props: NavIconProps) => (
    <Svg {...props}>
        <path d="M4 7h16M4 12h16M4 17h16" />
    </Svg>
);

export const IconSearch = (props: NavIconProps) => (
    <Svg {...props}>
        <circle cx="11" cy="11" r="6" />
        <path d="m15.6 15.6 4 4" />
    </Svg>
);

export const IconBell = (props: NavIconProps) => (
    <Svg {...props}>
        <path d="M6.5 9.8a5.5 5.5 0 0 1 11 0c0 3.9 1.6 5.4 1.6 5.4H4.9s1.6-1.5 1.6-5.4Z" />
        <path d="M10 18.6a2 2 0 0 0 4 0" />
    </Svg>
);

export const IconPlus = (props: NavIconProps) => (
    <Svg {...props}>
        <path d="M12 5.5v13M5.5 12h13" />
    </Svg>
);

export const IconSun = (props: NavIconProps) => (
    <Svg {...props}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 3v2M12 19v2M21 12h-2M5 12H3M18.4 5.6 17 7M7 17l-1.4 1.4M18.4 18.4 17 17M7 7 5.6 5.6" />
    </Svg>
);

export const IconMoon = (props: NavIconProps) => (
    <Svg {...props}>
        <path d="M20.2 14.6A8.6 8.6 0 0 1 9.4 3.8a8.6 8.6 0 1 0 10.8 10.8Z" />
    </Svg>
);

export const IconChevronDown = (props: NavIconProps) => (
    <Svg {...props}>
        <path d="m7 10 5 5 5-5" />
    </Svg>
);

export const IconSignOut = (props: NavIconProps) => (
    <Svg {...props}>
        <path d="M15 4.5H6.8a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2H15" />
        <path d="m16.5 9 3 3-3 3M11.5 12h8" />
    </Svg>
);

export const IconUser = (props: NavIconProps) => (
    <Svg {...props}>
        <circle cx="12" cy="8.8" r="3.3" />
        <path d="M5.6 19.5a6.4 6.4 0 0 1 12.8 0" />
    </Svg>
);

export const IconBuilding = (props: NavIconProps) => (
    <Svg {...props}>
        <path d="M5.5 20.5V6.6L12 4.5v16" />
        <path d="M12 20.5h6.5V9.6L12 7.5" />
        <path d="M8 10.5h1.5M8 14h1.5M8 17.5h1.5M14.5 13H16M14.5 16.5H16" />
    </Svg>
);
