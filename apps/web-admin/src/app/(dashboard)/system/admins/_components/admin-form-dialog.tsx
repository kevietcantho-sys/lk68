'use client';

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { adminApi, roleApi } from '@/lib/api';
import { FormDialog } from '@/components/ui';
import { MenuTree } from '../../roles/_components/menu-tree';

interface AdminRow {
  id: number;
  username: string;
  role_ids?: number[];
  menu_ids?: number[];
  table_id?: number | null;
  allow_change_odds_trigger?: number;
  [key: string]: unknown;
}

interface RoleItem {
  id: number;
  name: string;
}

interface MenuItem {
  id: number;
  name: string;
  parent_id: number | null;
}

interface AdminFormDialogProps {
  open: boolean;
  admin: AdminRow | null;
  onClose: () => void;
  onSuccess: () => void;
}

interface FormState {
  username: string;
  password: string;
  role_ids: number[];
  menu_ids: number[];
  table_id: string;
  allow_change_odds_trigger: boolean;
}

const defaultForm: FormState = {
  username: '',
  password: '',
  role_ids: [],
  menu_ids: [],
  table_id: '',
  allow_change_odds_trigger: false,
};

export function AdminFormDialog({ open, admin, onClose, onSuccess }: AdminFormDialogProps) {
  const [form, setForm] = useState<FormState>(defaultForm);
  const [roles, setRoles] = useState<RoleItem[]>([]);
  const [menus, setMenus] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const isEdit = !!admin;

  useEffect(() => {
    if (open) {
      Promise.all([
        roleApi.getAll() as unknown as Promise<RoleItem[]>,
        adminApi.getMenuAll() as unknown as Promise<MenuItem[]>,
      ])
        .then(([r, m]) => {
          setRoles(r);
          setMenus(m);
        })
        .catch(() => toast.error('Failed to load roles/menus'));
    }
  }, [open]);

  useEffect(() => {
    if (open && admin) {
      setForm({
        username: admin.username || '',
        password: '',
        role_ids: admin.role_ids || [],
        menu_ids: admin.menu_ids || [],
        table_id: admin.table_id != null ? String(admin.table_id) : '',
        allow_change_odds_trigger: admin.allow_change_odds_trigger === 1,
      });
    } else if (open) {
      setForm(defaultForm);
    }
  }, [open, admin]);

  const handleSubmit = async () => {
    if (!form.username.trim()) {
      toast.error('Username is required');
      return;
    }
    if (!isEdit && !form.password) {
      toast.error('Password is required');
      return;
    }

    setIsLoading(true);
    try {
      await adminApi.save({
        ...(isEdit ? { id: admin!.id } : {}),
        username: form.username.trim(),
        password: form.password || undefined,
        role_ids: form.role_ids,
        menu_ids: form.menu_ids,
        table_id: form.table_id ? Number(form.table_id) : null,
        allow_change_odds_trigger: form.allow_change_odds_trigger,
      } as Parameters<typeof adminApi.save>[0]);
      toast.success(isEdit ? 'Admin updated' : 'Admin created');
      onSuccess();
    } catch {
      toast.error(isEdit ? 'Failed to update admin' : 'Failed to create admin');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleRole = (roleId: number) => {
    setForm((p) => ({
      ...p,
      role_ids: p.role_ids.includes(roleId)
        ? p.role_ids.filter((id) => id !== roleId)
        : [...p.role_ids, roleId],
    }));
  };

  const inputClass = 'w-full h-9 px-3 text-sm rounded border border-input bg-background';

  return (
    <FormDialog
      open={open}
      onClose={onClose}
      onSubmit={handleSubmit}
      title={isEdit ? 'Edit Admin' : 'Add Admin'}
      isLoading={isLoading}
      size="lg"
    >
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">
            Username <span className="text-destructive">*</span>
          </label>
          <input
            type="text"
            value={form.username}
            onChange={(e) => setForm((p) => ({ ...p, username: e.target.value }))}
            className={inputClass}
            placeholder="Username"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Password {!isEdit && <span className="text-destructive">*</span>}
          </label>
          <input
            type="password"
            value={form.password}
            onChange={(e) => setForm((p) => ({ ...p, password: e.target.value }))}
            className={inputClass}
            placeholder={isEdit ? 'Leave blank to keep current' : 'Password'}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Roles</label>
          <div className="border border-border rounded p-2 max-h-[150px] overflow-y-auto space-y-1">
            {roles.length === 0 && (
              <p className="text-sm text-muted-foreground">No roles available</p>
            )}
            {roles.map((r) => (
              <label key={r.id} className="flex items-center gap-2 py-0.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.role_ids.includes(r.id)}
                  onChange={() => toggleRole(r.id)}
                  className="w-4 h-4 rounded border-input"
                />
                <span className="text-sm">{r.name}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Menu Permissions</label>
          <MenuTree
            menus={menus}
            selectedIds={form.menu_ids}
            onChange={(ids) => setForm((p) => ({ ...p, menu_ids: ids }))}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Table ID</label>
            <input
              type="number"
              value={form.table_id}
              onChange={(e) => setForm((p) => ({ ...p, table_id: e.target.value }))}
              className={inputClass}
              placeholder="Optional"
            />
          </div>
          <div className="flex items-end">
            <label className="flex items-center gap-2 h-9 cursor-pointer">
              <input
                type="checkbox"
                checked={form.allow_change_odds_trigger}
                onChange={(e) =>
                  setForm((p) => ({ ...p, allow_change_odds_trigger: e.target.checked }))
                }
                className="w-4 h-4 rounded border-input"
              />
              <span className="text-sm">Allow Change Odds Trigger</span>
            </label>
          </div>
        </div>
      </div>
    </FormDialog>
  );
}
