import { useState } from 'react';
import type { FormEvent } from 'react';
import Button from '../../../components/ui/Button/Button';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogTitle
} from '../../../components/ui/Dialog/Dialog';
import TextField from '../../../components/ui/TextField/TextField';
import { Check as IconCheck, Lock as IconLock } from 'lucide-react';
import type { TenantRole } from '../../../data/roles';
import { PERMISSION_MODULES, TOTAL_PERMISSIONS } from '../permissions.constants';
import styles from './styles/RoleEditorModal.module.css';

export type RoleDraft = {
    name: string;
    description: string;
    permissions: string[];
};

type RoleEditorModalProps = {
    open: boolean;
    role: TenantRole | null;
    readOnly?: boolean;
    onClose: () => void;
    onSave: (draft: RoleDraft) => void;
};

type RoleFormProps = Omit<RoleEditorModalProps, 'open'>;

const RoleForm = ({ role, readOnly = false, onClose, onSave }: RoleFormProps) => {
    const [name, setName] = useState(role?.name ?? '');
    const [description, setDescription] = useState(role?.description ?? '');
    const [selected, setSelected] = useState<ReadonlySet<string>>(
        () => new Set(role?.permissions ?? [])
    );
    const [touched, setTouched] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const nameError = name.trim() === '' ? 'Role name is required.' : '';
    const permissionError = selected.size === 0 ? 'Select at least one permission.' : '';

    const togglePermission = (key: string) => {
        setSelected((current) => {
            const next = new Set(current);
            if (next.has(key)) next.delete(key);
            else next.add(key);
            return next;
        });
    };

    const toggleModule = (keys: string[], allSelected: boolean) => {
        setSelected((current) => {
            const next = new Set(current);
            for (const key of keys) {
                if (allSelected) next.delete(key);
                else next.add(key);
            }
            return next;
        });
    };

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        setSubmitted(true);
        if (nameError || permissionError) return;
        onSave({
            name: name.trim(),
            description: description.trim(),
            permissions: PERMISSION_MODULES.flatMap((module) =>
                module.permissions.filter((permission) => selected.has(permission.key)).map((permission) => permission.key)
            )
        });
    };

    const title = readOnly
        ? `${role?.name} · System Default`
        : role
          ? 'Edit Custom Role'
          : 'Create Custom Role';

    return (
        <DialogContent className={styles.sheet}>
            <DialogTitle>{title}</DialogTitle>
            <DialogDescription>
                {readOnly
                    ? 'System default roles ship with every tenant and cannot be modified or deleted.'
                    : 'Name the role, describe its scope, and grant granular permissions per module.'}
            </DialogDescription>

            <form className={styles.form} onSubmit={handleSubmit} noValidate>
                <div className={styles.fields}>
                    <TextField
                        label="Role Name"
                        required
                        placeholder="e.g. Junior Warehouse Buyer"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        onBlur={() => setTouched(true)}
                        error={(submitted || touched) && nameError ? nameError : undefined}
                        disabled={readOnly}
                        autoFocus={!readOnly}
                    />
                    <TextField
                        label="Description"
                        placeholder="e.g. Can build Quick Orders up to limit, cannot approve POs or view billing."
                        value={description}
                        onChange={(event) => setDescription(event.target.value)}
                        disabled={readOnly}
                    />
                </div>

                <div className={styles.groups}>
                    {PERMISSION_MODULES.map((module) => {
                        const keys = module.permissions.map((permission) => permission.key);
                        const selectedInModule = keys.filter((key) => selected.has(key)).length;
                        const allSelected = selectedInModule === keys.length;
                        return (
                            <fieldset key={module.id} className={styles.group}>
                                <legend className={styles.legend}>
                                    <span className={styles.legendLabel}>{module.label}</span>
                                    <span className={styles.legendCount}>
                                        {selectedInModule} / {keys.length}
                                    </span>
                                    <label className={styles.selectAll}>
                                        <input
                                            type="checkbox"
                                            className={styles.checkbox}
                                            checked={allSelected}
                                            disabled={readOnly}
                                            ref={(el) => {
                                                if (el) el.indeterminate = selectedInModule > 0 && !allSelected;
                                            }}
                                            onChange={() => toggleModule(keys, allSelected)}
                                        />
                                        Select All
                                    </label>
                                </legend>
                                <div className={styles.permList}>
                                    {module.permissions.map((permission) => (
                                        <label key={permission.key} className={styles.permRow}>
                                            <input
                                                type="checkbox"
                                                className={styles.checkbox}
                                                checked={selected.has(permission.key)}
                                                disabled={readOnly}
                                                onChange={() => togglePermission(permission.key)}
                                            />
                                            <span className={styles.permBody}>
                                                <span className={styles.permLabel}>
                                                    {permission.label}
                                                    <code className={styles.permKey}>{permission.key}</code>
                                                </span>
                                                <span className={styles.permText}>{permission.description}</span>
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </fieldset>
                        );
                    })}
                </div>

                {submitted && permissionError ? (
                    <p className={styles.permError} role="alert">
                        {permissionError}
                    </p>
                ) : null}

                <footer className={styles.actions}>
                    <span className={styles.selectedCount} role="status">
                        {selected.size} / {TOTAL_PERMISSIONS} permissions selected
                    </span>
                    {readOnly ? (
                        <Button type="button" variant="secondary" onClick={onClose}>
                            <IconLock size={16} />
                            Close
                        </Button>
                    ) : (
                        <>
                            <Button type="button" variant="ghost" onClick={onClose}>
                                Cancel
                            </Button>
                            <Button type="submit">
                                <IconCheck size={18} />
                                {role ? 'Save Role' : 'Create Role'}
                            </Button>
                        </>
                    )}
                </footer>
            </form>
        </DialogContent>
    );
};

const RoleEditorModal = ({ open, role, readOnly, onClose, onSave }: RoleEditorModalProps) => (
    <Dialog open={open} onOpenChange={(next) => { if (!next) onClose(); }}>
        {open ? (
            <RoleForm
                key={role?.id ?? 'new'}
                role={role}
                readOnly={readOnly}
                onClose={onClose}
                onSave={onSave}
            />
        ) : null}
    </Dialog>
);

export default RoleEditorModal;