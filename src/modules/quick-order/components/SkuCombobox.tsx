import { useId, useState } from 'react';
import type { KeyboardEvent } from 'react';
import { Popover, PopoverAnchor, PopoverContent } from '../../../components/ui/Popover/Popover';
import { searchSkus } from '../../../data/catalog';
import type { CatalogSku } from '../../../data/catalog';
import { formatCurrency } from '../../../utils/format';
import styles from './styles/SkuCombobox.module.css';

export type SkuComboboxProps = {
    value: string;
    invalid?: boolean;
    ariaLabel: string;
    onChange: (value: string) => void;
    onSelect: (sku: CatalogSku) => void;
    onBlur?: () => void;
};

const SkuCombobox = ({ value, invalid = false, ariaLabel, onChange, onSelect, onBlur }: SkuComboboxProps) => {
    const listboxId = useId();
    const [open, setOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);

    const results = searchSkus(value, 6);
    const showList = open && results.length > 0;
    const activeOption = showList ? results[Math.min(activeIndex, results.length - 1)] : undefined;

    const select = (sku: CatalogSku) => {
        onSelect(sku);
        setOpen(false);
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.nativeEvent.isComposing || event.keyCode === 229) return;

        if (event.key === 'ArrowDown') {
            event.preventDefault();
            if (!showList) {
                setOpen(true);
                setActiveIndex(0);
            } else {
                setActiveIndex((current) => (current + 1) % results.length);
            }
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            if (showList) {
                setActiveIndex((current) => (current - 1 + results.length) % results.length);
            }
        } else if (event.key === 'Enter') {
            if (showList && activeOption) {
                event.preventDefault();
                select(activeOption);
            }
        } else if (event.key === 'Escape') {
            if (showList) {
                event.preventDefault();
                setOpen(false);
            }
        } else if (event.key === 'Tab') {
            setOpen(false);
        }
    };

    return (
        <Popover open={showList}>
            <PopoverAnchor asChild>
                <input
                    type="text"
                    role="combobox"
                    aria-label={ariaLabel}
                    aria-expanded={showList}
                    aria-controls={listboxId}
                    aria-activedescendant={activeOption ? `${listboxId}-${activeOption.sku}` : undefined}
                    aria-autocomplete="list"
                    aria-invalid={invalid ? 'true' : undefined}
                    autoComplete="off"
                    spellCheck={false}
                    placeholder="Type SKU or search…"
                    className={`${styles.input} sku-code ${invalid ? styles.inputInvalid : ''}`}
                    value={value}
                    onChange={(event) => {
                        onChange(event.target.value);
                        setOpen(true);
                        setActiveIndex(0);
                    }}
                    onFocus={() => setOpen(true)}
                    onBlur={() => {
                        setOpen(false);
                        onBlur?.();
                    }}
                    onKeyDown={handleKeyDown}
                />
            </PopoverAnchor>
            <PopoverContent
                role="listbox"
                id={listboxId}
                aria-label="Catalog matches"
                align="start"
                className={styles.content}
                onOpenAutoFocus={(event) => event.preventDefault()}
                onCloseAutoFocus={(event) => event.preventDefault()}
                onPointerDownOutside={(event) => event.preventDefault()}
            >
                {results.map((sku, index) => (
                    <div
                        key={sku.sku}
                        id={`${listboxId}-${sku.sku}`}
                        role="option"
                        aria-selected={activeOption?.sku === sku.sku}
                        className={styles.option}
                        data-active={activeOption?.sku === sku.sku ? 'true' : undefined}
                        onMouseEnter={() => setActiveIndex(index)}
                        onMouseDown={(event) => event.preventDefault()}
                        onClick={() => select(sku)}
                    >
                        <span className={`${styles.optionSku} sku-code`}>{sku.sku}</span>
                        <span className={styles.optionName}>{sku.name}</span>
                        <span className={styles.optionMeta}>
                            {sku.packSize} · <span className="price-tag">{formatCurrency(sku.tiers[0].unitPrice)}</span>
                            <span
                                className={sku.stockStatus === 'low-stock' ? styles.stockLow : styles.stockOk}
                            >
                                {sku.stockStatus === 'low-stock' ? `Low · ${sku.unitsOnHand} left` : 'In stock'}
                            </span>
                        </span>
                    </div>
                ))}
            </PopoverContent>
        </Popover>
    );
};

export default SkuCombobox;