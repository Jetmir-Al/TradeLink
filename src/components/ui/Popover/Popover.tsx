import React from 'react';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import styles from '../styles/Popover.module.css';

export const Popover = PopoverPrimitive.Root;
export const PopoverTrigger = PopoverPrimitive.Trigger;
export const PopoverAnchor = PopoverPrimitive.Anchor;

export const PopoverContent = React.forwardRef<
    HTMLDivElement,
    React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>
>(({ className, align = 'center', sideOffset = 4, ...props }, ref) => (
    <PopoverPrimitive.Portal>
        <PopoverPrimitive.Content
            ref={ref}
            align={align}
            sideOffset={sideOffset}
            className={`${styles.content} ${className || ''}`}
            {...props}
        >
            {props.children}
            <PopoverPrimitive.Arrow className={styles.arrow} />
        </PopoverPrimitive.Content>
    </PopoverPrimitive.Portal>
));
PopoverContent.displayName = PopoverPrimitive.Content.displayName;