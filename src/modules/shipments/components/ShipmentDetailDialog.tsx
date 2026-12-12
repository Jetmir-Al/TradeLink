import { useState } from 'react';
import type { FormEvent } from 'react';
import { CalendarClock as IconEta, Download as IconDownload, MapPin as IconOrigin, PackageCheck as IconReceive, Scale as IconUnits, Truck as IconCarrier, Warehouse as IconDestination } from 'lucide-react';
import Button from '../../../components/ui/Button/Button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '../../../components/ui/Dialog/Dialog';
import SelectField from '../../../components/ui/SelectField/SelectField';
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge';
import type { BadgeTone } from '../../../components/ui/StatusBadge/StatusBadge';
import TextField from '../../../components/ui/TextField/TextField';
import { findSku } from '../../../data/catalog';
import {
    MILESTONE_LABELS,
    RECEIVING_CONDITION_LABELS,
    SHIPMENT_STATUS_LABELS,
    shipmentBackorder,
    shipmentOrdered,
    shipmentShipped
} from '../../../data/shipments';
import type { ReceivingCondition, Shipment, ShipmentStatus } from '../../../data/shipments';
import { formatDate, formatInteger } from '../../../utils/format';
import styles from './styles/ShipmentDetailDialog.module.css';

const STATUS_TONES: Record<ShipmentStatus, BadgeTone> = {
    'in-transit': 'info',
    'out-for-delivery': 'warning',
    'awaiting-receiving': 'neutral',
    delivered: 'success'
};

const CONDITION_OPTIONS = (Object.entries(RECEIVING_CONDITION_LABELS) as Array<[ReceivingCondition, string]>).map(
    ([value, label]) => ({ value, label })
);

const CONDITION_TONES: Record<ReceivingCondition, BadgeTone> = {
    good: 'success',
    damaged: 'danger',
    short: 'warning'
};

export type ReceivingDraft = {
    receiver: string;
    condition: ReceivingCondition;
};

type ShipmentDetailDialogProps = {
    shipment: Shipment | null;
    onClose: () => void;
    onReceive: (shipment: Shipment, draft: ReceivingDraft) => void;
    onDownloadSlip: (shipment: Shipment) => void;
};

const milestoneStamp = (at: string): string => `${formatDate(at.slice(0, 10))} · ${at.slice(11, 16)}`;

const ReceivingForm = ({ onReceive }: { onReceive: (draft: ReceivingDraft) => void }) => {
    const [receiver, setReceiver] = useState('');
    const [condition, setCondition] = useState<ReceivingCondition>('good');
    const [submitted, setSubmitted] = useState(false);

    const receiverError = receiver.trim() === '' ? 'Receiver name is required for the POD.' : '';

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        setSubmitted(true);
        if (receiverError) return;
        onReceive({ receiver: receiver.trim(), condition });
    };

    return (
        <form className={styles.receivingForm} onSubmit={handleSubmit} noValidate>
            <TextField
                label="Receiver Name"
                required
                placeholder="e.g. R. Alvarez · Receiving lead"
                value={receiver}
                onChange={(event) => setReceiver(event.target.value)}
                error={submitted ? receiverError : undefined}
                hint="Printed on the proof-of-delivery record."
            />
            <SelectField
                label="Goods Condition"
                options={CONDITION_OPTIONS}
                value={condition}
                onChange={(event) => setCondition(event.target.value as ReceivingCondition)}
                hint="Damaged or short receipts open a carrier claim automatically."
            />
            <Button type="submit">
                <IconReceive size={16} />
                Confirm Goods Received
            </Button>
        </form>
    );
};

const ShipmentSheet = ({ shipment, onClose, onReceive, onDownloadSlip }: Omit<ShipmentDetailDialogProps, 'shipment'> & { shipment: Shipment }) => {
    const firstPending = shipment.milestones.findIndex((milestone) => !milestone.at);
    const backorder = shipmentBackorder(shipment);

    return (
        <DialogContent className={styles.sheet}>
            <header className={styles.head}>
                <div>
                    <DialogTitle className={styles.title}>
                        <span className="order-number">{shipment.id}</span>
                    </DialogTitle>
                    <DialogDescription>
                        Linked <span className="order-number">{shipment.poId}</span> · {shipment.supplier} · {shipment.carrier}
                    </DialogDescription>
                </div>
                <StatusBadge tone={STATUS_TONES[shipment.status]}>
                    {SHIPMENT_STATUS_LABELS[shipment.status]}
                </StatusBadge>
            </header>

            <dl className={styles.metaGrid}>
                <div className={styles.metaItem}>
                    <dt>
                        <IconOrigin size={15} />
                        Origin Dispatch Hub
                    </dt>
                    <dd>{shipment.origin}</dd>
                </div>
                <div className={styles.metaItem}>
                    <dt>
                        <IconDestination size={15} />
                        Receiving Warehouse
                    </dt>
                    <dd>{shipment.destination}</dd>
                </div>
                <div className={styles.metaItem}>
                    <dt>
                        <IconCarrier size={15} />
                        Carrier &amp; Tracking
                    </dt>
                    <dd>
                        {shipment.carrier} · <span className={styles.mono}>{shipment.tracking}</span>
                        <span className={styles.metaSub}>{shipment.service}</span>
                    </dd>
                </div>
                <div className={styles.metaItem}>
                    <dt>
                        <IconUnits size={15} />
                        Handling Units
                    </dt>
                    <dd>
                        <span className={styles.mono}>{shipment.pallets}</span> Pallets ·{' '}
                        <span className={styles.mono}>{formatInteger(shipment.weightKg)}</span> kg
                    </dd>
                </div>
                <div className={styles.metaItem}>
                    <dt>
                        <IconEta size={15} />
                        {shipment.status === 'delivered' ? 'Delivered On' : 'Estimated Arrival'}
                    </dt>
                    <dd>
                        <span className={styles.mono}>{formatDate(shipment.deliveredOn ?? shipment.eta)}</span>
                        {shipment.status === 'awaiting-receiving' ? (
                            <span className={styles.metaSub}>Trailer on dock · awaiting count-back and POD</span>
                        ) : null}
                    </dd>
                </div>
            </dl>

            <section aria-labelledby="shipment-timeline-title">
                <h3 id="shipment-timeline-title" className={styles.sectionTitle}>
                    Freight Milestones
                </h3>
                <ol className={styles.timeline}>
                    {shipment.milestones.map((milestone, index) => {
                        const state = milestone.at
                            ? 'complete'
                            : index === firstPending && shipment.status !== 'delivered'
                              ? 'current'
                              : 'upcoming';
                        return (
                            <li key={milestone.step} className={styles.milestone} data-state={state}>
                                <span className={styles.milestoneDot} aria-hidden="true" />
                                <div className={styles.milestoneBody}>
                                    <p className={styles.milestoneLabel}>
                                        {MILESTONE_LABELS[milestone.step]}
                                        {state === 'current' ? <span className={styles.currentTag}>Current</span> : null}
                                    </p>
                                    <p className={styles.milestoneLocation}>{milestone.location}</p>
                                    {milestone.at ? (
                                        <p className={styles.milestoneTime}>{milestoneStamp(milestone.at)}</p>
                                    ) : null}
                                </div>
                            </li>
                        );
                    })}
                </ol>
            </section>

            <section aria-labelledby="shipment-manifest-title">
                <h3 id="shipment-manifest-title" className={styles.sectionTitle}>
                    Line-Item Manifest
                    {backorder > 0 ? (
                        <span className={styles.backorderTag}>
                            <span className="font-mono">{formatInteger(backorder)}</span> units on backorder
                        </span>
                    ) : null}
                </h3>
                <div className={styles.manifestScroll}>
                    <table className={styles.manifest}>
                        <thead>
                            <tr>
                                <th scope="col">SKU</th>
                                <th scope="col">Product Name</th>
                                <th scope="col" className={styles.numCol}>Ordered Qty</th>
                                <th scope="col" className={styles.numCol}>Shipped This Delivery</th>
                                <th scope="col" className={styles.numCol}>Remaining Backorder</th>
                            </tr>
                        </thead>
                        <tbody>
                            {shipment.lines.map((line) => {
                                const remaining = Math.max(0, line.ordered - line.shipped);
                                return (
                                    <tr key={line.sku}>
                                        <td>
                                            <span className="sku-code">{line.sku}</span>
                                        </td>
                                        <td>{findSku(line.sku)?.name ?? 'Unknown item'}</td>
                                        <td className={styles.numCol}>{formatInteger(line.ordered)}</td>
                                        <td className={styles.numCol}>{formatInteger(line.shipped)}</td>
                                        <td className={`${styles.numCol} ${remaining > 0 ? styles.backorderCell : styles.zeroCell}`}>
                                            {formatInteger(remaining)}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                        <tfoot>
                            <tr>
                                <td colSpan={2}>Totals</td>
                                <td className={styles.numCol}>{formatInteger(shipmentOrdered(shipment))}</td>
                                <td className={styles.numCol}>{formatInteger(shipmentShipped(shipment))}</td>
                                <td className={`${styles.numCol} ${backorder > 0 ? styles.backorderCell : styles.zeroCell}`}>
                                    {formatInteger(backorder)}
                                </td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </section>

            {shipment.status === 'awaiting-receiving' ? (
                <section className={styles.receivingPanel} aria-labelledby="shipment-receiving-title">
                    <h3 id="shipment-receiving-title" className={styles.sectionTitle}>
                        Warehouse Receiving · Proof of Delivery
                    </h3>
                    <p className={styles.receivingHint}>
                        Count back against the manifest, then sign the POD to close this shipment and release{' '}
                        <span className="order-number">{shipment.poId}</span> for invoice matching.
                    </p>
                    <ReceivingForm onReceive={(draft) => onReceive(shipment, draft)} />
                </section>
            ) : shipment.status === 'delivered' ? (
                <section className={styles.receivedPanel} aria-labelledby="shipment-received-title">
                    <h3 id="shipment-received-title" className={styles.sectionTitle}>
                        Proof of Delivery
                    </h3>
                    <p className={styles.receivedLine}>
                        Received by <strong>{shipment.receiver}</strong>
                        {shipment.deliveredOn ? (
                            <>
                                {' '}on <span className={styles.mono}>{formatDate(shipment.deliveredOn)}</span>
                            </>
                        ) : null}
                        {shipment.condition ? (
                            <StatusBadge tone={CONDITION_TONES[shipment.condition]}>
                                {RECEIVING_CONDITION_LABELS[shipment.condition]}
                            </StatusBadge>
                        ) : null}
                    </p>
                    {shipment.receivingNote ? <p className={styles.receivingNote}>{shipment.receivingNote}</p> : null}
                </section>
            ) : null}

            <footer className={styles.actions}>
                <Button variant="secondary" onClick={() => onDownloadSlip(shipment)}>
                    <IconDownload size={16} />
                    Download Packing Slip
                </Button>
                <Button variant="ghost" onClick={onClose}>
                    Close
                </Button>
            </footer>
        </DialogContent>
    );
};

const ShipmentDetailDialog = ({ shipment, onClose, onReceive, onDownloadSlip }: ShipmentDetailDialogProps) => (
    <Dialog open={shipment !== null} onOpenChange={(next) => { if (!next) onClose(); }}>
        {shipment ? (
            <ShipmentSheet
                key={shipment.id}
                shipment={shipment}
                onClose={onClose}
                onReceive={onReceive}
                onDownloadSlip={onDownloadSlip}
            />
        ) : null}
    </Dialog>
);

export default ShipmentDetailDialog;