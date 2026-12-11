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
import type { BadgeTone } from '../../../components/ui/StatusBadge/StatusBadge';
import TextField from '../../../components/ui/TextField/TextField';
import { useToast } from '../../../components/ui/Toast/toastContext';
import { Plus as IconPlus, Trash2 as IconTrash } from 'lucide-react';
import { TEAM_MEMBERS, TEAM_ROLE_LABELS } from '../../../data/organization';
import type { TeamMember, TeamRole } from '../../../data/organization';
import { formatCurrency } from '../../../utils/format';
import styles from './styles/TeamTab.module.css';

const ROLE_TONES: Record<TeamRole, BadgeTone> = {
    buyer: 'neutral',
    approver: 'info',
    finance: 'success'
};

const ROLE_OPTIONS = (Object.entries(TEAM_ROLE_LABELS) as Array<[TeamRole, string]>).map(([value, label]) => ({
    value,
    label
}));

const LIMIT_OPTIONS = [
    { value: '2500', label: 'Up to $2,500' },
    { value: '10000', label: 'Up to $10,000' },
    { value: '25000', label: 'Up to $25,000' },
    { value: '100000', label: 'Up to $100,000' }
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type InviteDraft = {
    name: string;
    email: string;
    role: TeamRole;
    approvalLimit: number;
};

const InviteForm = ({ onClose, onCreate }: { onClose: () => void; onCreate: (draft: InviteDraft) => void }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [role, setRole] = useState<TeamRole>('buyer');
    const [limit, setLimit] = useState('2500');
    const [touched, setTouched] = useState<ReadonlySet<string>>(new Set());
    const [submitted, setSubmitted] = useState(false);

    const errors = {
        name: name.trim() === '' ? 'Full name is required.' : '',
        email: !EMAIL_PATTERN.test(email.trim()) ? 'Enter a valid work email.' : ''
    };

    const showError = (field: keyof typeof errors) =>
        (submitted || touched.has(field)) && errors[field] ? errors[field] : undefined;

    const markTouched = (field: string) => setTouched((current) => new Set(current).add(field));

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        setSubmitted(true);
        if (errors.name || errors.email) return;
        onCreate({ name: name.trim(), email: email.trim(), role, approvalLimit: Number(limit) });
    };

    return (
        <DialogContent className={styles.inviteSheet}>
            <DialogTitle>Invite Member</DialogTitle>
            <DialogDescription>
                The member joins as Invited until they accept the email invitation.
            </DialogDescription>

            <form className={styles.inviteForm} onSubmit={handleSubmit} noValidate>
                <TextField
                    label="Full Name"
                    required
                    placeholder="e.g. Jordan Avery"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    onBlur={() => markTouched('name')}
                    error={showError('name')}
                    autoFocus
                />
                <TextField
                    label="Work Email"
                    required
                    type="email"
                    placeholder="name@acmeindustrial.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    onBlur={() => markTouched('email')}
                    error={showError('email')}
                />
                <SelectField
                    label="Role"
                    options={ROLE_OPTIONS}
                    value={role}
                    onChange={(event) => setRole(event.target.value as TeamRole)}
                />
                <SelectField
                    label="Order Approval Limit"
                    options={LIMIT_OPTIONS}
                    value={limit}
                    onChange={(event) => setLimit(event.target.value)}
                    description="Orders above this limit route to the next approver."
                />

                <footer className={styles.inviteActions}>
                    <Button type="button" variant="ghost" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button type="submit">
                        <IconPlus size={18} />
                        Send Invite
                    </Button>
                </footer>
            </form>
        </DialogContent>
    );
};

const TeamTab = () => {
    const { notify } = useToast();
    const [members, setMembers] = useState<TeamMember[]>(() => TEAM_MEMBERS.map((member) => ({ ...member })));
    const [inviteOpen, setInviteOpen] = useState(false);
    const [announcement, setAnnouncement] = useState('');

    const handleInvite = (draft: InviteDraft) => {
        const member: TeamMember = {
            id: `tm-${String(members.length + 1).padStart(2, '0')}-${draft.name.toLowerCase().replace(/\s+/g, '-')}`,
            name: draft.name,
            email: draft.email,
            role: draft.role,
            approvalLimit: draft.approvalLimit,
            status: 'invited'
        };
        setMembers((current) => [...current, member]);
        setInviteOpen(false);
        setAnnouncement(`${draft.name} invited as ${TEAM_ROLE_LABELS[draft.role]}`);
        notify({
            title: 'Invitation sent',
            description: `${draft.name} joins as ${TEAM_ROLE_LABELS[draft.role]} once they accept.`,
            tone: 'success'
        });
    };

    const handleRemove = (member: TeamMember) => {
        setMembers((current) => current.filter((entry) => entry.id !== member.id));
        setAnnouncement(`${member.name} removed from the team`);
        notify({
            title: `${member.name} removed`,
            description: 'Their pending approvals route to the next eligible approver.',
            tone: 'warning',
            action: {
                label: 'Undo',
                onAction: () => setMembers((current) => [...current, member])
            }
        });
    };

    return (
        <div className={styles.card}>
            <header className={styles.cardHeader}>
                <div>
                    <h2 className={styles.cardTitle}>Team &amp; Approval Roles</h2>
                    <p className={styles.cardText}>
                        <span className="font-mono">{members.length}</span> seats · order approval limits enforce the
                        procurement flow
                    </p>
                </div>
                <Button size="sm" onClick={() => setInviteOpen(true)}>
                    <IconPlus size={16} />
                    Invite Member
                </Button>
            </header>

            <div className={styles.tableScroll} role="region" aria-labelledby="team-table-caption" tabIndex={0}>
                <table className={styles.table}>
                    <caption id="team-table-caption" className={styles.srOnly}>
                        Team members with roles, approval limits, and seat status
                    </caption>
                    <thead>
                        <tr>
                            <th scope="col">Member</th>
                            <th scope="col">Role</th>
                            <th scope="col">Approval Limit</th>
                            <th scope="col">Status</th>
                            <th scope="col">
                                <span className={styles.srOnly}>Actions</span>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {members.map((member) => (
                            <tr key={member.id}>
                                <th scope="row" className={styles.rowHead}>
                                    <span className={styles.memberName}>{member.name}</span>
                                    <span className={styles.memberEmail}>{member.email}</span>
                                </th>
                                <td>
                                    <StatusBadge tone={ROLE_TONES[member.role]}>
                                        {TEAM_ROLE_LABELS[member.role]}
                                    </StatusBadge>
                                </td>
                                <td className="font-mono">Up to {formatCurrency(member.approvalLimit)}</td>
                                <td>
                                    <StatusBadge tone={member.status === 'active' ? 'success' : 'warning'}>
                                        {member.status === 'active' ? 'Active' : 'Invited'}
                                    </StatusBadge>
                                </td>
                                <td className={styles.actionsCell}>
                                    <button
                                        type="button"
                                        className={styles.removeButton}
                                        aria-label={`Remove ${member.name}`}
                                        onClick={() => handleRemove(member)}
                                    >
                                        <IconTrash size={16} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <p role="status" className={styles.srOnly}>
                {announcement}
            </p>

            <Dialog open={inviteOpen} onOpenChange={(open) => { if (!open) setInviteOpen(false); }}>
                {inviteOpen ? <InviteForm onClose={() => setInviteOpen(false)} onCreate={handleInvite} /> : null}
            </Dialog>
        </div>
    );
};

export default TeamTab;