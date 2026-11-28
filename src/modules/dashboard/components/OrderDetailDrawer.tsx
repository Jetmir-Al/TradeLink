import { Drawer, DrawerContent, DrawerTitle } from '../../../components/ui/Drawer/Drawer';
import Button from '../../../components/ui/Button/Button';
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge';
import { Copy as IconReorder, Download as IconDownload } from 'lucide-react';
import { findSku, tierPriceFor } from '../../../data/catalog';
import { PO_STATUS_LABELS, poLineTotal, poTotal } from '../../../data/orders';
import type { PoStatus, PurchaseOrder } from '../../../data/orders';
import { formatCurrency, formatDate } from '../../../utils/format';
import styles from './styles/OrderDetailDrawer.module.css';

const STATUS_TONES: Record<PoStatus, 'success' | 'info' | 'warning' | 'danger'> = {
    delivered: 'success',
    'in-transit': 'info',
    processing: 'info',
    'pending-approval': 'warning',
    cancelled: 'danger'
};

const STEPS = ['Submitted', 'Approved', 'Dispatched', 'Delivered'] as const;

const REACHED_STEP: Record<PoStatus, number> = {
    'pending-approval': 0,
    processing: 1,
    'in-transit': 2,
    delivered: 3,
    cancelled: 0
};

export type OrderDetailDrawerProps = {
    order: PurchaseOrder | null;
    onClose: () => void;
    onReorder: (order: PurchaseOrder) => void;
    onDownload: (order: PurchaseOrder) => void;
};

const OrderDetailDrawer = ({ order, onClose, onReorder, onDownload }: OrderDetailDrawerProps) => (
    <Drawer open={order !== null} onOpenChange={(open) => !open && onClose()}>
        <DrawerContent side="right" className={styles.drawer} closeLabel="Close order details">
            {order ? (
                <div className={styles.body}>
                    <header className={styles.head}>
                        <DrawerTitle className={`${styles.poNumber} order-number`}>{order.id}</DrawerTitle>
                        <StatusBadge tone={STATUS_TONES[order.status]}>{PO_STATUS_LABELS[order.status]}</StatusBadge>
                        <p className={styles.supplier}>{order.supplier}</p>
                    </header>

                    <dl className={styles.meta}>
                        <div className={styles.metaRow}>
                            <dt>Submitted</dt>
                            <dd>{formatDate(order.submittedOn)}</dd>
                        </div>
                        {order.expectedOn ? (
                            <div className={styles.metaRow}>
                                <dt>Expected delivery</dt>
                                <dd>{formatDate(order.expectedOn)}</dd>
                            </div>
                        ) : null}
                        <div className={styles.metaRow}>
                            <dt>Payment terms</dt>
                            <dd>{order.terms}</dd>
                        </div>
                        <div className={styles.metaRow}>
                            <dt>Ship to</dt>
                            <dd>{order.shipTo}</dd>
                        </div>
                    </dl>

                    <ol className={styles.timeline} aria-label="Order progress">
                        {STEPS.map((step, index) => {
                            const reached = REACHED_STEP[order.status];
                            const state = index < reached ? 'done' : index === reached ? 'current' : 'todo';
                            return (
                                <li
                                    key={step}
                                    className={[styles.step, styles[state]].join(' ')}
                                    aria-current={state === 'current' ? 'step' : undefined}
                                >
                                    <span className={styles.stepDot} aria-hidden="true" />
                                    <span className={styles.stepLabel}>{step}</span>
                                </li>
                            );
                        })}
                    </ol>

                    <div className={styles.linesWrap}>
                        <table className={styles.lines}>
                            <caption className={styles.srOnly}>Line items for {order.id}</caption>
                            <thead>
                                <tr>
                                    <th scope="col">SKU</th>
                                    <th scope="col">Item</th>
                                    <th scope="col" className={styles.num}>Qty</th>
                                    <th scope="col" className={styles.num}>Unit</th>
                                    <th scope="col" className={styles.num}>Total</th>
                                </tr>
                            </thead>
                            <tbody>
                                {order.lines.map((line) => {
                                    const sku = findSku(line.sku);
                                    return (
                                        <tr key={line.sku}>
                                            <td className="sku-code">{line.sku}</td>
                                            <td className={styles.itemName}>{sku?.name ?? line.sku}</td>
                                            <td className={`${styles.num} font-mono`}>{line.qty}</td>
                                            <td className={`${styles.num} price-tag`}>
                                                {formatCurrency(sku ? tierPriceFor(sku, line.qty) : 0)}
                                            </td>
                                            <td className={`${styles.num} price-tag`}>{formatCurrency(poLineTotal(line))}</td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    <p className={styles.grand}>
                        <span>Grand total</span>
                        <span className="price-tag">{formatCurrency(poTotal(order))}</span>
                    </p>

                    <footer className={styles.footer}>
                        <Button variant="primary" onClick={() => onReorder(order)}>
                            <IconReorder size={18} />
                            Reorder
                        </Button>
                        <Button variant="secondary" onClick={() => onDownload(order)}>
                            <IconDownload size={18} />
                            Download Invoice
                        </Button>
                    </footer>
                </div>
            ) : null}
        </DrawerContent>
    </Drawer>
);

export default OrderDetailDrawer;