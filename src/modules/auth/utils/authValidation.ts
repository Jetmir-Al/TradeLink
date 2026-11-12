export const BUSINESS_ROLES = [
    {
        value: 'buyer',
        label: 'Buyer organization',
        description: 'Raise purchase orders, manage requisition approvals and track inbound shipments.'
    },
    {
        value: 'supplier',
        label: 'Supplier / Distributor',
        description: 'Publish catalogues, confirm wholesale orders and manage allocated stock.'
    },
    {
        value: 'procurement_admin',
        label: 'Procurement admin',
        description: 'Administer buying groups, credit limits and user seats across the organization.'
    }
] as const;

export type BusinessRole = (typeof BUSINESS_ROLES)[number]['value'];

export type FieldErrors<T extends string> = Partial<Record<T, string>>;

export type LoginValues = {
    email: string;
    password: string;
    rememberWorkstation: boolean;
};

export type SignupValues = {
    companyName: string;
    taxId: string;
    businessRole: BusinessRole | '';
    fullName: string;
    email: string;
    password: string;
    confirmPassword: string;
    acceptTerms: boolean;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

const CONSUMER_EMAIL_DOMAINS = [
    'gmail.com',
    'googlemail.com',
    'outlook.com',
    'hotmail.com',
    'live.com',
    'yahoo.com',
    'icloud.com',
    'me.com',
    'proton.me',
    'protonmail.com',
    'aol.com',
    'mail.ru',
    'gmx.com'
];

const TAX_ID_PATTERN = /^[A-Z]{2}[A-Z0-9]{5,14}$/;

export const normalizeTaxId = (value: string): string => value.replace(/[\s-]/g, '').toUpperCase();

export const isValidTaxId = (value: string): boolean => TAX_ID_PATTERN.test(normalizeTaxId(value));

export const emailDomainError = (value: string): string | undefined => {
    const trimmed = value.trim();
    if (!trimmed) return 'Work email is required.';
    if (!EMAIL_PATTERN.test(trimmed)) return 'Enter a valid email address.';
    const domain = trimmed.split('@')[1]?.toLowerCase() ?? '';
    if (CONSUMER_EMAIL_DOMAINS.includes(domain)) {
        return 'Personal email domains are not accepted. Use your company address.';
    }
    return undefined;
};

export type PasswordRule = {
    id: string;
    label: string;
    passed: boolean;
};

const PASSWORD_RULES: Array<{ id: string; label: string; test: (value: string) => boolean }> = [
    { id: 'length', label: 'At least 12 characters', test: (v) => v.length >= 12 },
    { id: 'case', label: 'Upper and lower case letters', test: (v) => /[a-z]/.test(v) && /[A-Z]/.test(v) },
    { id: 'number', label: 'At least one number', test: (v) => /\d/.test(v) },
    { id: 'symbol', label: 'At least one symbol', test: (v) => /[^A-Za-z0-9]/.test(v) }
];

export const passwordRules = (value: string): PasswordRule[] =>
    PASSWORD_RULES.map((rule) => ({ id: rule.id, label: rule.label, passed: rule.test(value) }));

export const passwordScore = (value: string): number => {
    if (!value) return 0;
    const passed = passwordRules(value).filter((rule) => rule.passed).length;
    const bonus = value.length >= 16 ? 1 : 0;
    return Math.min(4, Math.max(0, passed - 1 + bonus));
};

export const STRENGTH_LABELS = ['Empty', 'Too weak', 'Weak', 'Corporate ready', 'Strong'] as const;

export const validateLogin = (values: LoginValues): FieldErrors<keyof LoginValues> => {
    const errors: FieldErrors<keyof LoginValues> = {};
    const emailError = emailDomainError(values.email);
    if (emailError) errors.email = emailError;
    if (!values.password) errors.password = 'Password is required.';
    return errors;
};

export const validateSignup = (values: SignupValues): FieldErrors<keyof SignupValues> => {
    const errors: FieldErrors<keyof SignupValues> = {};

    const company = values.companyName.trim();
    if (!company) errors.companyName = 'Registered company name is required.';
    else if (company.length < 3) errors.companyName = 'Enter the full legal entity name.';

    if (!values.taxId.trim()) errors.taxId = 'Tax ID / VAT number is required.';
    else if (!isValidTaxId(values.taxId)) errors.taxId = 'Use a 2-letter country prefix plus 5-14 characters, e.g. DE123456789.';

    if (!values.businessRole) errors.businessRole = 'Select how your organization operates on TradeLink.';

    const fullName = values.fullName.trim();
    if (!fullName) errors.fullName = 'Representative full name is required.';
    else if (!/^[\p{L}][\p{L}\s'.-]{1,79}$/u.test(fullName)) errors.fullName = 'Enter your given and family name.';

    const emailError = emailDomainError(values.email);
    if (emailError) errors.email = emailError;

    const failed = passwordRules(values.password).filter((rule) => !rule.passed);
    if (!values.password) errors.password = 'Password is required.';
    else if (failed.length > 0) errors.password = `${failed.length} password rule${failed.length > 1 ? 's' : ''} still unmet.`;

    if (!values.confirmPassword) errors.confirmPassword = 'Confirm your password.';
    else if (values.confirmPassword !== values.password) errors.confirmPassword = 'Passwords do not match.';

    if (!values.acceptTerms) errors.acceptTerms = 'Accept the trade terms and data processing agreement.';

    return errors;
};

export const hasErrors = (errors: FieldErrors<string>): boolean => Object.keys(errors).length > 0;
