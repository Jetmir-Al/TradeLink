type IconProps = {
    size?: number;
    className?: string;
};

const svgProps = (size: number) =>
    ({
        width: size,
        height: size,
        viewBox: '0 0 24 24',
        fill: 'none',
        stroke: 'currentColor',
        strokeWidth: 1.75,
        strokeLinecap: 'round',
        strokeLinejoin: 'round',
        'aria-hidden': true,
        focusable: false
    }) as const;

export const IconPlus = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <path d="M12 5v14M5 12h14" />
    </svg>
);

export const IconUpload = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <path d="M12 15V4m-6 5 6-6 6 6M4 20h16" />
    </svg>
);

export const IconClipboard = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <path d="M9 4h6v3H9Z" />
        <path d="M9 4H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2" />
        <path d="M9 12h6M9 16h4" />
    </svg>
);

export const IconTrash = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6" />
    </svg>
);

export const IconX = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <path d="M6 6l12 12M18 6 6 18" />
    </svg>
);

export const IconSearch = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
    </svg>
);

export const IconDots = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <circle cx="5" cy="12" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="19" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </svg>
);

export const IconDownload = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <path d="M12 4v11m-6-5 6 6 6-6M4 20h16" />
    </svg>
);

export const IconReorder = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <path d="M20 12a8 8 0 1 1-2.34-5.66M20 4v4h-4" />
    </svg>
);

export const IconEye = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);

export const IconAlert = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <path d="M12 3 2.5 20h19L12 3ZM12 10v4M12 17.2v.01" />
    </svg>
);

export const IconCheck = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <path d="m5 13 4 4L19 7" />
    </svg>
);

export const IconBox = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <path d="M21 8 12 3 3 8v8l9 5 9-5V8ZM3 8l9 5 9-5M12 13v8" />
    </svg>
);

export const IconArrowRight = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <path d="M4 12h16m-6-6 6 6-6 6" />
    </svg>
);

export const IconInfo = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 11v5M12 8v.01" />
    </svg>
);

export const IconChevronDown = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <path d="m7 10 5 5 5-5" />
    </svg>
);

export const IconSort = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <path d="m8 9 4-4 4 4M8 15l4 4 4-4" />
    </svg>
);

export const IconFile = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <path d="M6 3h8l4 4v14H6ZM14 3v4h4M9 12h6M9 16h6" />
    </svg>
);

export const IconCalendar = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 10h18M8 3v4M16 3v4" />
    </svg>
);

export const IconClock = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
    </svg>
);

export const IconCreditCard = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <path d="M2 10h20M6 15h4" />
    </svg>
);

export const IconTrendUp = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <path d="m3 17 6-6 4 4 8-8M15 7h6v6" />
    </svg>
);

export const IconTruck = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <path d="M1 7h12v9H1ZM13 10h4l3 3v3h-7" />
        <circle cx="6" cy="18" r="1.6" />
        <circle cx="17" cy="18" r="1.6" />
    </svg>
);

export const IconMinus = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <path d="M5 12h14" />
    </svg>
);

export const IconGrid = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <rect x="4" y="4" width="7" height="7" rx="1" />
        <rect x="13" y="4" width="7" height="7" rx="1" />
        <rect x="4" y="13" width="7" height="7" rx="1" />
        <rect x="13" y="13" width="7" height="7" rx="1" />
    </svg>
);

export const IconRows = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01" />
    </svg>
);

export const IconFilter = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <path d="M3 5h18l-7 8v5l-4 2v-7L3 5Z" />
    </svg>
);

export const IconPrinter = ({ size = 18, className }: IconProps) => (
    <svg {...svgProps(size)} className={className}>
        <path d="M7 8V3h10v5M7 17H4a1 1 0 0 1-1-1v-6a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-3" />
        <path d="M7 14h10v7H7Z" />
    </svg>
);