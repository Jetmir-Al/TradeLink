import { useState } from 'react';
import type { FormEvent } from 'react';
import Button from '../../../components/ui/Button/Button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle
} from '../../../components/ui/Dialog/Dialog';
import SelectField from '../../../components/ui/SelectField/SelectField';
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge';
import TextField from '../../../components/ui/TextField/TextField';
import { IconCheck, IconDownload } from '../../../components/ui/Icons/Icons';
import { findSku } from '../../../data/catalog';
import {
    INVOICE_STATUS_LABELS,
    INVOICE_STATUS_TONES,
    invoiceDisplayStatus,
    invoiceDueBadge
} from '../../../data/invoices';
import type { Invoice } from '../../../data/invoices';
import { PURCHASE_ORDERS, poGrandTotal, poLineTotal } from '../../../data/orders';
import { findPartnerByName } from '../../../data/partners';
import { formatCurrency, formatDate } from '../../../utils/format';
import styles from './styles/InvoicePaymentDialog.module.css';

export type PaymentSubmission = {
    method: 'Wire' | 'ACH';
    reference: string;
};

type InvoicePaymentDialogProps = {
    invoice: Invoice | null;
    billedOnPo: number;
    onClose: () => void;
    onPay: (invoice: Invoice, payment: PaymentSubmission) => void;
    onDownloadPdf: (invoice: Invoice) => void;
};

const METHOD_OPTIONS = [
    { value: 'Wire', label: 'Wire Transfer' },
    { value: 'ACH', label: 'ACH Debit' }
];

const InvoiceBody = ({
    invoice,
    billedOnPo,
    onClose,
    onPay,
    onDownloadPdf
}: { invoice: Invoice } & Omit<InvoicePaymentDialogProps, 'invoice'>) => {
    const [method, setMethod] = useState<'Wire' | 'ACH'>('Wire');
    const [reference, setReference] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const status = invoiceDisplayStatus(invoice);
    const due = invoiceDueBadge(invoice);
    const payable = status === 'open' || status === 'overdue';
    const order = invoice.poId ? PURCHASE_ORDERS.find((entry) => entry.id === invoice.poId) : undefined;
    const partner = findPartnerByName(invoice.partner);
    const remainingOnPo = order ? Math.max(0, poGrandTotal(order) - billedOnPo) : 0;

    const referenceError = reference.trim() === '' ? 'Enter the wire / ACH reference from your bank.' : '';

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        setSubmitted(true);
        if (referenceError) return;
        onPay(invoice, { method, reference: reference.trim() });
    };

    return (
        <DialogContent className={styles.sheet}>
            <DialogTitle className="order-number">{invoice.id}</DialogTitle>
            <DialogDescription>
                {invoice.partner} ·{' '}
                {invoice.poId ? (
                    <>
                        Linked PO <span className="font-mono">{invoice.poId}</span>
                    </>
                ) : (
                    'Services invoice (no purchase order)'
                )}
            </DialogDescription>

            <div className={styles.statusRow}>
                <StatusBadge tone={INVOICE_STATUS_TONES[status]}>{INVOICE_STATUS_LABELS[status]}</StatusBadge>
                <StatusBadge tone={due.tone}>{due.label}</StatusBadge>
                <span className={styles.termsTag}>{invoice.description}</span>
            </div>

            <dl className={styles.metaGrid}>
                <div className={styles.metaItem}>
                    <dt>Issue Date</dt>
                    <dd className="font-mono">{formatDate(invoice.issuedOn)}</dd>
                </div>
                <div className={styles.metaItem}>
                    <dt>Due Date</dt>
                    <dd className="font-mono">{formatDate(invoice.dueOn)}</dd>
                </div>
                <div className={styles.metaItem}>
                    <dt>Amount Due</dt>
                    <dd className="price-tag">{formatCurrency(invoice.amount)}</dd>
                </div>
            </dl>

            {order ? (
                <>
                    <h3 className={styles.sectionTitle}>Itemized charges · {order.id}</h3>
                    <div className={styles.lineScroll}>
                        <table className={styles.lineTable}>
                            <caption className={styles.srOnly}>
                                Purchase order line items backing {invoice.id}
                            </caption>
                            <thead>
                                <tr>
                                    <th scope="col">SKU</th>
                                    <th scope="col">Description</th>
                                    <th scope="col" className={styles.num}>
                                        Qty
                                    </th>
                                    <th scope="col" className={styles.num}>
                                        Line Total
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {order.lines.map((line) => (
                                    <tr key={line.sku}>
                                        <td className="sku-code">{line.sku}</td>
                                        <td className={styles.descCell}>{findSku(line.sku)?.name ?? 'Unknown item'}</td>
                                        <td className={`${styles.num} font-mono`}>{line.qty}</td>
                                        <td className={`${styles.num} price-tag`}>{formatCurrency(poLineTotal(line))}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <dl className={styles.totals}>
                        <div className={styles.totalRow}>
                            <dt>PO grand total (incl. freight &amp; tax)</dt>
                            <dd className="price-tag">{formatCurrency(poGrandTotal(order))}</dd>
                        </div>
                        <div className={`${styles.totalRow} ${styles.billedRow}`}>
                            <dt>Billed on this invoice</dt>
                            <dd className="price-tag">{formatCurrency(invoice.amount)}</dd>
                        </div>
                        <div className={styles.totalRow}>
                            <dt>Remaining on PO (milestone billing)</dt>
                            <dd className="price-tag">{formatCurrency(remainingOnPo)}</dd>
                        </div>
                    </dl>
                </>
            ) : (
                <>
                    <h3 className={styles.sectionTitle}>Itemized charges</h3>
                    <div className={styles.serviceLine}>
                        <span>{invoice.description}</span>
                        <span className="price-tag">{formatCurrency(invoice.amount)}</span>
                    </div>
                </>
            )}

            <h3 className={styles.sectionTitle}>Wire / ACH remittance instructions</h3>
            <div className={styles.bankBlock}>
                <p>
                    Beneficiary <span className="font-mono">{invoice.partner}</span>
                </p>
                <p>
                    Bank <span className="font-mono">{partner?.bank.name ?? 'Pending verification'}</span>
                </p>
                <p>
                    SWIFT/BIC <span className="font-mono">{partner?.bank.swift ?? '—'}</span>
                </p>
                <p>
                    Account <span className="font-mono">{partner?.bank.account ?? '—'}</span>
                </p>
                <p>
                    Wire reference <span className="font-mono">{invoice.id}</span>
                </p>
            </div>

            {status === 'paid' ? (
                <div className={styles.receipt} role="status">
                    <IconCheck size={16} className={styles.receiptIcon} />
                    <span>
                        Paid {invoice.paidOn ? formatDate(invoice.paidOn) : ''} via {invoice.method} · reference{' '}
                        <span className="font-mono">{invoice.reference}</span>
                    </span>
                </div>
            ) : null}

            {status === 'draft' ? (
                <p className={styles.draftNote}>
                    Draft invoice — not yet issued. Payment opens once the partner finalizes this invoice.
                </p>
            ) : null}

            <form className={styles.form} onSubmit={handleSubmit} noValidate>
                {payable ? (
                    <div className={styles.payFields}>
                        <SelectField
                            label="Payment Method"
                            options={METHOD_OPTIONS}
                            value={method}
                            onChange={(event) => setMethod(event.target.value as 'Wire' | 'ACH')}
                        />
                        <TextField
                            label="Wire / ACH Reference"
                            required
                            mono
                            placeholder="e.g. WIRE-88901"
                            value={reference}
                            onChange={(event) => setReference(event.target.value)}
                            error={submitted && referenceError ? referenceError : undefined}
                            hint={`Include ${invoice.id} in your bank transfer memo.`}
                        />
                    </div>
                ) : null}

                <footer className={styles.actions}>
                    <Button type="button" variant="secondary" onClick={() => onDownloadPdf(invoice)}>
                        <IconDownload size={18} />
                        Download PDF
                    </Button>
                    {payable ? (
                        <Button type="submit">
                            <IconCheck size={18} />
                            Mark as Paid / Submit Wire Reference
                        </Button>
                    ) : (
                        <Button type="button" variant="ghost" onClick={onClose}>
                            Close
                        </Button>
                    )}
                </footer>
            </form>
        </DialogContent>
    );
};

const InvoicePaymentDialog = ({ invoice, billedOnPo, onClose, onPay, onDownloadPdf }: InvoicePaymentDialogProps) => (
    <Dialog open={invoice !== null} onOpenChange={(open) => { if (!open) onClose(); }}>
        {invoice ? (
            <InvoiceBody
                key={invoice.id}
                invoice={invoice}
                billedOnPo={billedOnPo}
                onClose={onClose}
                onPay={onPay}
                onDownloadPdf={onDownloadPdf}
            />
        ) : null}
    </Dialog>
);

export default InvoicePaymentDialog;