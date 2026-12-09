import { useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import Button from '../../../components/ui/Button/Button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle
} from '../../../components/ui/Dialog/Dialog';
import { Upload as IconUpload } from 'lucide-react';
import { parseSkuText } from '../utils/matrix';
import type { DraftLine } from '../utils/orderDraft';
import styles from './styles/PasteSkusDialog.module.css';

export type PasteSkusDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onApply: (lines: DraftLine[]) => void;
};

const PasteSkusDialog = ({ open, onOpenChange, onApply }: PasteSkusDialogProps) => {
    const [text, setText] = useState('');
    const [fileName, setFileName] = useState('');
    const fileInputRef = useRef<HTMLInputElement>(null);

    const parsed = parseSkuText(text);
    const hasInput = text.trim().length > 0;

    const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) return;
        setFileName(file.name);
        const reader = new FileReader();
        reader.onload = () => {
            setText(typeof reader.result === 'string' ? reader.result : '');
        };
        reader.readAsText(file);
        event.target.value = '';
    };

    const handleApply = () => {
        if (parsed.lines.length === 0) return;
        onApply(parsed.lines);
        setText('');
        setFileName('');
        onOpenChange(false);
    };

    const handleOpenChange = (next: boolean) => {
        if (!next) {
            setText('');
            setFileName('');
        }
        onOpenChange(next);
    };

    return (
        <Dialog open={open} onOpenChange={handleOpenChange}>
            <DialogContent className={styles.dialog}>
                <DialogTitle>Upload CSV / Paste SKUs</DialogTitle>
                <DialogDescription>
                    One line per item, formatted as <code className="sku-code">SKU, Qty</code>. Duplicate SKUs are merged.
                </DialogDescription>

                <div className={styles.fileRow}>
                    <Button variant="secondary" size="sm" onClick={() => fileInputRef.current?.click()}>
                        <IconUpload size={16} />
                        Choose CSV file
                    </Button>
                    <span className={styles.fileName}>{fileName || 'No file selected'}</span>
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept=".csv,text/csv,text/plain"
                        className={styles.fileInput}
                        aria-label="Upload CSV file"
                        onChange={handleFile}
                    />
                </div>

                <label className={styles.textareaLabel} htmlFor="paste-skus-text">
                    SKU list
                </label>
                <textarea
                    id="paste-skus-text"
                    className={`${styles.textarea} font-mono`}
                    rows={7}
                    placeholder={'SKU-4409, 24\nSKU-5102, 60\nSKU-7301, 40'}
                    value={text}
                    onChange={(event) => setText(event.target.value)}
                    spellCheck={false}
                />

                {hasInput ? (
                    <div className={styles.preview} role="status">
                        <p className={styles.previewSummary}>
                            {parsed.lines.length} valid {parsed.lines.length === 1 ? 'line' : 'lines'} ready to add
                            {parsed.errors.length > 0 ? ` · ${parsed.errors.length} skipped` : ''}
                        </p>
                        {parsed.errors.length > 0 ? (
                            <ul className={styles.errorList}>
                                {parsed.errors.map((error) => (
                                    <li key={error}>{error}</li>
                                ))}
                            </ul>
                        ) : null}
                    </div>
                ) : null}

                <footer className={styles.footer}>
                    <Button variant="secondary" onClick={() => handleOpenChange(false)}>
                        Cancel
                    </Button>
                    <Button variant="primary" disabled={parsed.lines.length === 0} onClick={handleApply}>
                        Add {parsed.lines.length > 0 ? `${parsed.lines.length} ` : ''}to Matrix
                    </Button>
                </footer>
            </DialogContent>
        </Dialog>
    );
};

export default PasteSkusDialog;