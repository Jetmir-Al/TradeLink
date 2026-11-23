import React from 'react';
import * as DrawerPrimitive from '@radix-ui/react-dialog';
import styles from '../styles/Drawer.module.css';

export const Drawer = DrawerPrimitive.Root;
export const DrawerTrigger = DrawerPrimitive.Trigger;
export const DrawerClose = DrawerPrimitive.Close;

export const DrawerTitle = React.forwardRef<
    HTMLHeadingElement,
    React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Title>
>(({ className, ...props }, ref) => (
    <DrawerPrimitive.Title ref={ref} className={`${styles.title} ${className || ''}`} {...props} />
));
DrawerTitle.displayName = DrawerPrimitive.Title.displayName;

export const DrawerContent = React.forwardRef<
    HTMLDivElement,
    React.ComponentPropsWithoutRef<typeof DrawerPrimitive.Content> & { side?: 'left' | 'right'; closeLabel?: string }
>(({ children, className, side = 'left', closeLabel = 'Close navigation', ...props }, ref) => (
    <DrawerPrimitive.Portal>
        <DrawerPrimitive.Overlay className={styles.overlay} />
        <DrawerPrimitive.Content
            ref={ref}
            aria-describedby={undefined}
            className={`${styles.content} ${styles[side]} ${className || ''}`}
            {...props}
        >
            {children}
            <DrawerPrimitive.Close className={styles.close} aria-label={closeLabel}>
                ✕
            </DrawerPrimitive.Close>
        </DrawerPrimitive.Content>
    </DrawerPrimitive.Portal>
));
DrawerContent.displayName = DrawerPrimitive.Content.displayName;
