const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const compactCurrency = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 1
});
const integer = new Intl.NumberFormat('en-US');

export const formatCurrency = (value: number): string => currency.format(value);

export const formatCompactCurrency = (value: number): string => compactCurrency.format(value);

export const formatInteger = (value: number): string => integer.format(value);

export const formatSignedPercent = (value: number): string =>
    `${value > 0 ? '+' : ''}${value.toFixed(1)}%`;

export const formatDate = (iso: string): string =>
    new Date(`${iso}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });