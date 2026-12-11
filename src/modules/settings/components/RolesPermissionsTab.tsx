import { useRef, useState } from 'react';
import Button from '../../../components/ui/Button/Button';
import StatusBadge from '../../../components/ui/StatusBadge/StatusBadge';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from '../../../components/ui/Dropdown/Dropdown';
import { ClipboardList as IconClipboard, Eye as IconEye, Lock as IconLock, MoreHorizontal as IconDots, Plus as IconPlus, ShieldCheck as IconShield, Trash2 as IconTrash } from 'lucide-react';
import { useToast } from '../../../components/ui/Toast/toastContext';
import { TENANT_ROLES } from '../../../data/roles';
import type { TenantRole } from '../../../data/roles';
import { PERMISSION_MODULES, TOTAL_PERMISSIONS } from '../permissions.constants';
import RoleEditorModal from './RoleEditorModal';
import type { RoleDraft } from './RoleEditorModal';
import styles from './styles/RolesPermissionsTab.module.css';

const MODULE_SHORT_LABELS: Record<string, string> = {
    catalog: 'Catalog',
    orders: 'Orders',
    billing: 'Billing',
    partners: 'Partners',
    org: 'Org & Team'
};

type EditorState = { mode: 'create' | 'edit' | 'view'; role: TenantRole | null };

const RolesPermissionsTab = () => {
    const [roles, setRoles] = useState<TenantRole[]>(TENANT_ROLES);
    const [editor, setEditor] = useState<EditorState | null>(null);
    const nextCustomId = useRef(1);
    const { notify } = useToast();

    const handleSave = (draft: RoleDraft) => {
        if (editor?.mode === 'edit' && editor.role) {
            const target = editor.role;
            setRoles((current) =>
                current.map((role) => (role.id === target.id ? { ...role, ...draft } : role))
            );
            notify({
                title: 'Role updated',
                description: `${draft.name} now grants ${draft.permissions.length} of ${TOTAL_PERMISSIONS} permissions.`,
                tone: 'success'
            });
        } else {
            const role: TenantRole = {
                id: `custom-${nextCustomId.current++}`,
                kind: 'custom',
                memberCount: 0,
                ...draft
            };
            setRoles((current) => [...current, role]);
            notify({
                title: 'Custom role created',
                description: `${draft.name} is ready to assign from Team & Approval Roles.`,
                tone: 'success'
            });
        }
        setEditor(null);
    };

    const handleDelete = (role: TenantRole) => {
        const index = roles.findIndex((entry) => entry.id === role.id);
        setRoles((current) => current.filter((entry) => entry.id !== role.id));
        notify({
            title: 'Role deleted',
            description: `${role.name} was removed. Assigned members fall back to Buyer access.`,
            tone: 'info',
            action: {
                label: 'Undo',
                onAction: () =>
                    setRoles((current) => {
                        const next = [...current];
                        next.splice(Math.min(index, next.length), 0, role);
                        return next;
                    })
            }
        });
    };

    return (
        <div className={styles.wrap}>
            <header className={styles.toolbar}>
                <div className={styles.intro}>
                    <h2 className={styles.heading}>
                        <IconShield size={18} className={styles.headingIcon} />
                        Roles & Permissions
                    </h2>
                    <p className={styles.sub}>
                        System defaults are read-only. Custom roles are scoped to this tenant and map to
                        dot-separated permission claims.
                    </p>
                </div>
                <Button onClick={() => setEditor({ mode: 'create', role: null })}>
                    <IconPlus size={18} />
                    Create Custom Role
                </Button>
            </header>

            <p className={styles.srOnly} role="status">
                {roles.length} roles, {roles.filter((role) => role.kind === 'custom').length} custom
            </p>

            <div className={styles.grid}>
                {roles.map((role) => (
                    <article key={role.id} className={styles.card} data-kind={role.kind}>
                        <header className={styles.cardHeader}>
                            <h3 className={styles.roleName}>{role.name}</h3>
                            {role.kind === 'system' ? (
                                <span className={styles.systemBadge}>
                                    <IconLock size={13} />
                                    System Default
                                </span>
                            ) : (
                                <StatusBadge tone="info">Custom Role</StatusBadge>
                            )}
                        </header>
                        <p className={styles.roleText}>{role.description}</p>

                        <dl className={styles.stats}>
                            <div className={styles.stat}>
                                <dt className={styles.statLabel}>Assigned</dt>
                                <dd className={styles.statValue}>
                                    {role.memberCount} {role.memberCount === 1 ? 'User' : 'Users'}
                                </dd>
                            </div>
                            <div className={styles.stat}>
                                <dt className={styles.statLabel}>Permissions</dt>
                                <dd className={styles.statValue}>
                                    {role.permissions.length} / {TOTAL_PERMISSIONS}
                                </dd>
                            </div>
                        </dl>

                        <ul className={styles.modules} aria-label={`Modules covered by ${role.name}`}>
                            {PERMISSION_MODULES.map((module) => {
                                const granted = module.permissions.filter((permission) =>
                                    role.permissions.includes(permission.key)
                                ).length;
                                return (
                                    <li
                                        key={module.id}
                                        className={styles.moduleChip}
                                        data-active={granted > 0 || undefined}
                                    >
                                        {MODULE_SHORT_LABELS[module.id]}
                                        <span className={styles.moduleCount}>{granted}</span>
                                    </li>
                                );
                            })}
                        </ul>

                        <footer className={styles.cardActions}>
                            {role.kind === 'system' ? (
                                <Button
                                    variant="secondary"
                                    size="sm"
                                    onClick={() => setEditor({ mode: 'view', role })}
                                >
                                    <IconEye size={16} />
                                    View Permissions
                                </Button>
                            ) : (
                                <>
                                    <Button
                                        variant="secondary"
                                        size="sm"
                                        onClick={() => setEditor({ mode: 'edit', role })}
                                    >
                                        <IconClipboard size={16} />
                                        Edit Role
                                    </Button>
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <button
                                                type="button"
                                                className={styles.moreButton}
                                                aria-label={`More actions for ${role.name}`}
                                            >
                                                <IconDots size={18} />
                                            </button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem
                                                className={styles.menuItem}
                                                onSelect={() => setEditor({ mode: 'edit', role })}
                                            >
                                                <IconClipboard size={16} />
                                                Edit Role
                                            </DropdownMenuItem>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem
                                                className={`${styles.menuItem} ${styles.menuDanger}`}
                                                onSelect={() => handleDelete(role)}
                                            >
                                                <IconTrash size={16} />
                                                Delete Role
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </>
                            )}
                        </footer>
                    </article>
                ))}
            </div>

            <RoleEditorModal
                open={editor !== null}
                role={editor?.role ?? null}
                readOnly={editor?.mode === 'view'}
                onClose={() => setEditor(null)}
                onSave={handleSave}
            />
        </div>
    );
};

export default RolesPermissionsTab;