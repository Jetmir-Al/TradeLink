import Button from '../../../components/ui/Button/Button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle
} from '../../../components/ui/Dialog/Dialog';
import { Check as IconCheck } from 'lucide-react';
import { COMPANY } from '../../../data/analytics';
import { formatCurrency, formatInteger } from '../../../utils/format';
import type { MatrixTotals } from '../utils/matrix';
import styles from './styles/SubmitOrderDialog.module.css';

export type SubmitLine = {
    sku: string;
    name: string;
    qty: number;
    lineTotal: number;
};

export type SubmitOrderDialogProps = {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onConfirm: () => void;
    poRef: string;
    terms: string;
    totals: MatrixTotals;
    lines: SubmitLine[];
};

const SubmitOrderDialog = ({ open, onOpenChange, onConfirm, poRef, terms, totals, lines }: SubmitOrderDialogProps) => (
    <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className={styles.dialog}>
            <DialogTitle>Confirm Purchase Order</DialogTitle>
            <DialogDescription>
                Review the recap below. Submitting sends <span className="order-number">{poRef}</span> to the
                listed suppliers under {terms} terms.
            </DialogDescription>

            <dl className={styles.meta}>
                <div className={styles.metaRow}>
                    <dt>Buyer</dt>
                    <dd>
                        {COMPANY.name} · {COMPANY.buyerId}
                    </dd>
                </div>
                <div className={styles.metaRow}>
                    <dt>Payment terms</dt>
                    <dd>{terms}</dd>
                </div>
                <div className={styles.metaRow}>
                    <dt>Lines / Units</dt>
                    <dd className="font-mono">
                        {totals.totalSkus} SKUs · {formatInteger(totals.totalUnits)} units
                    </dd>
                </div>
            </dl>

            <div className={styles.linesWrap}>
                <table className={styles.lines}>
                    <caption className={styles.srOnly}>Order lines for {poRef}</caption>
                    <thead>
                        <tr>
                            <th scope="col">SKU</th>
                            <th scope="col">Item</th>
                            <th scope="col" className={styles.num}>Qty</th>
                            <th scope="col" className={styles.num}>Total</th>
                        </tr>
                    </thead>
                    <tbody>
                        {lines.map((line) => (
                            <tr key={line.sku}>
                                <td className="sku-code">{line.sku}</td>
                                <td>{line.name}</td>
                                <td className={`${styles.num} font-mono`}>{line.qty}</td>
                                <td className={`${styles.num} price-tag`}>{formatCurrency(line.lineTotal)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className={styles.totals}>
                <p className={styles.totalRow}>
                    <span>Volume discount</span>
                    <span className={`${styles.discount} price-tag`}>−{formatCurrency(totals.discount)}</span>
                </p>
                <p className={styles.totalRow}>
                    <span>Estimated freight</span>
                    <span className="price-tag">{totals.freight === 0 ? 'Waived' : formatCurrency(totals.freight)}</span>
                </p>
                <p className={`${styles.totalRow} ${styles.grand}`}>
                    <span>Grand total</span>
                    <span className="price-tag">{formatCurrency(totals.grandTotal)}</span>
                </p>
            </div>

            <footer className={styles.footer}>
                <Button variant="secondary" onClick={() => onOpenChange(false)}>
                    Keep Editing
                </Button>
                <Button variant="primary" onClick={onConfirm}>
                    <IconCheck size={18} />
                    Confirm &amp; Submit
                </Button>
            </footer>
        </DialogContent>
    </Dialog>
);

export default SubmitOrderDialog;