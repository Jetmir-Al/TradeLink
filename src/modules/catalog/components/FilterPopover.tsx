import { useState } from 'react';
import {
    Popover,
    PopoverContent,
    PopoverTrigger
} from '../../../components/ui/Popover/Popover';
import { Check as IconCheck, ChevronDown as IconChevronDown } from 'lucide-react';
import styles from './styles/FilterPopover.module.css';

export type FilterOption = {
    value: string;
    label: string;
};

type FilterPopoverProps = {
    label: string;
    value: string;
    options: FilterOption[];
    onChange: (value: string) => void;
};

const FilterPopover = ({ label, value, options, onChange }: FilterPopoverProps) => {
    const [open, setOpen] = useState(false);
    const activeLabel = options.find((option) => option.value === value)?.label ?? options[0].label;
    const isActive = value !== options[0].value;

    return (
        <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger asChild>
                <button
                    type="button"
                    className={[styles.trigger, isActive ? styles.triggerActive : ''].filter(Boolean).join(' ')}
                    aria-label={`${label} filter: ${activeLabel}`}
                >
                    <span className={styles.triggerLabel}>{label}:</span>
                    <span className={styles.triggerValue}>{activeLabel}</span>
                    <IconChevronDown size={14} className={styles.chevron} />
                </button>
            </PopoverTrigger>
            <PopoverContent align="start" className={styles.content}>
                <div role="listbox" aria-label={`${label} options`} className={styles.list}>
                    {options.map((option) => {
                        const selected = option.value === value;
                        return (
                            <button
                                key={option.value}
                                type="button"
                                role="option"
                                aria-selected={selected}
                                className={[styles.option, selected ? styles.optionSelected : '']
                                    .filter(Boolean)
                                    .join(' ')}
                                onClick={() => {
                                    onChange(option.value);
                                    setOpen(false);
                                }}
                            >
                                <span className={styles.optionLabel}>{option.label}</span>
                                {selected ? <IconCheck size={14} className={styles.optionCheck} /> : null}
                            </button>
                        );
                    })}
                </div>
            </PopoverContent>
        </Popover>
    );
};

export default FilterPopover;