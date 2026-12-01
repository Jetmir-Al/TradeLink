import Button from '../../../components/ui/Button/Button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle
} from '../../../components/ui/Dialog/Dialog';
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge';
import { useToast } from '../../../components/ui/Toast/toastContext';
import { Copy as IconReorder, Download as IconDownload, Printer as IconPrinter } from 'lucide-react';
import { findSku, tierPriceFor } from '../../../data/catalog';
import {
    PO_STATUS_LABELS,
    poDiscount,
    poFreight,
    poGrandTotal,
    poLineTotal,
    poListSubtotal,
    poTax,
    poTotal
} from '../../../data/orders';
import type { PurchaseOrder } from '../../../data/orders';
import { formatCurrency, formatDate } from '../../../utils/format';
import { downloadInvoicePdf } from '../../../utils/orderDocuments';
import { STATUS_TONES } from '../utils/ordersView';
import styles from './styles/OrderInspectorDialog.module.css';

type OrderInspectorDialogProps = {
    order: PurchaseOrder | null;
    onClose: () => void;
    onReorder: (order: PurchaseOrder) => void;
};

const OrderInspectorDialog = ({ order, onClose, onReorder }: OrderInspectorDialogProps) => {
    const { notify } = useToast();

    const handlePdf = () => {
        if (!order) return;
        downloadInvoicePdf(order);
        notify({
            title: 'PDF invoice downloaded',
            description: `${order.id}-invoice.pdf saved to your device.`,
            tone: 'info'
        });
    };

    return (
        <Dialog open={order !== null} onOpenChange={(open) => { if (!open) onClose(); }}>
            {order ? (
                <DialogContent className={styles.sheet}>
                    <DialogTitle className="order-number">{order.id}</DialogTitle>
                    <DialogDescription>
                        {order.supplier} · Reference <span className="font-mono">{order.reference}</span>
                    </DialogDescription>

                    <div className={styles.statusRow}>
                        <StatusBadge tone={STATUS_TONES[order.status]}>
                            {PO_STATUS_LABELS[order.status]}
                        </StatusBadge>
                        <span className={styles.termsTag}>{order.terms}</span>
                    </div>

                    <dl className={styles.metaGrid}>
                        <div className={styles.metaItem}>
                            <dt>Issue Date</dt>
                            <dd>{formatDate(order.submittedOn)}</dd>
                        </div>
                        <div className={styles.metaItem}>
                            <dt>Expected Delivery</dt>
                            <dd>{order.expectedOn ? formatDate(order.expectedOn) : 'Awaiting confirmation'}</dd>
                        </div>
                        <div className={styles.metaItem}>
                            <dt>Payment Terms</dt>
                            <dd>{order.terms}</dd>
                        </div>
                        <div className={styles.metaItem}>
                            <dt>Shipping Warehouse</dt>
                            <dd>{order.shipTo}</dd>
                        </div>
                    </dl>

                    <h3 className={styles.sectionTitle}>Line items</h3>
                    <div className={styles.lineScroll}>
                        <table className={styles.lineTable}>
                            <caption className={styles.srOnly}>Line items for {order.id}</caption>
                            <thead>
                                <tr>
                                    <th scope="col">SKU</th>
                                    <th scope="col">Description</th>
                                    <th scope="col" className={styles.num}>
                                        Qty
                                    </th>
                                    <th scope="col" className={styles.num}>
                                        Unit Price
                                    </th>
                                    <th scope="col" className={styles.num}>
                                        Subtotal
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {order.lines.map((line) => {
                                    const sku = findSku(line.sku);
                                    const unitPrice = sku ? tierPriceFor(sku, line.qty) : 0;
                                    return (
                                        <tr key={line.sku}>
                                            <td className="sku-code">{line.sku}</td>
                                            <td className={styles.descCell}>{sku?.name ?? 'Unknown item'}</td>
                                            <td className={`${styles.num} font-mono`}>{line.qty}</td>
                                            <td className={`${styles.num} price-tag`}>{formatCurrency(unitPrice)}</td>
                                            <td className={`${styles.num} price-tag`}>
                                                {formatCurrency(poLineTotal(line))}
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    <dl className={styles.totals}>
                        <div className={styles.totalRow}>
                            <dt>Subtotal (list price)</dt>
                            <dd className="price-tag">{formatCurrency(poListSubtotal(order))}</dd>
                        </div>
                        <div className={`${styles.totalRow} ${styles.discountRow}`}>
                            <dt>Volume discount</dt>
                            <dd className="price-tag">−{formatCurrency(poDiscount(order))}</dd>
                        </div>
                        <div className={styles.totalRow}>
                            <dt>Goods subtotal</dt>
                            <dd className="price-tag">{formatCurrency(poTotal(order))}</dd>
                        </div>
                        <div className={styles.totalRow}>
                            <dt>Freight</dt>
                            <dd className="price-tag">{formatCurrency(poFreight(order))}</dd>
                        </div>
                        <div className={styles.totalRow}>
                            <dt>Tax (8.25%)</dt>
                            <dd className="price-tag">{formatCurrency(poTax(order))}</dd>
                        </div>
                        <div className={`${styles.totalRow} ${styles.grandRow}`}>
                            <dt>Grand Total</dt>
                            <dd className="price-tag">{formatCurrency(poGrandTotal(order))}</dd>
                        </div>
                    </dl>

                    <footer className={styles.actions}>
                        <Button variant="secondary" onClick={() => window.print()}>
                            <IconPrinter size={18} />
                            Print
                        </Button>
                        <Button variant="secondary" onClick={handlePdf}>
                            <IconDownload size={18} />
                            Download PDF
                        </Button>
                        <Button onClick={() => onReorder(order)}>
                            <IconReorder size={18} />
                            Reorder All Items
                        </Button>
                    </footer>
                </DialogContent>
            ) : null}
        </Dialog>
    );
};

export default OrderInspectorDialog;