import { useState } from 'react';
import { Search as IconSearch } from 'lucide-react';
import styles from '../styles/GlobalSearch.module.css';

const GlobalSearch = () => {
    const [value, setValue] = useState('');

    return (
        <form
            className={styles.search}
            role="search"
            onSubmit={(event) => {
                event.preventDefault();
            }}
        >
            <span className={styles.icon} aria-hidden="true">
                <IconSearch size={18} />
            </span>
            <input
                className={styles.input}
                type="search"
                value={value}
                onChange={(event) => setValue(event.target.value)}
                placeholder="Search SKU, PO #, or Supplier..."
                aria-label="Search SKU, purchase order number, or supplier"
                autoComplete="off"
                data-placeholder="true"
            />
            <kbd className={styles.shortcut} aria-hidden="true">
                ⌘K
            </kbd>
        </form>
    );
};

export default GlobalSearch;
