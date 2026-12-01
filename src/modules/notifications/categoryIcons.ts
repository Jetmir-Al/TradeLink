import { ClipboardList as IconClipboard, CreditCard as IconCreditCard, Package as IconBox } from 'lucide-react';
import type { NotificationCategory } from '../../data/notifications';
import type { ComponentType } from 'react';

export const CATEGORY_ICONS: Record<NotificationCategory, ComponentType<{ size?: number; className?: string }>> = {
    orders: IconClipboard,
    billing: IconCreditCard,
    inventory: IconBox
};