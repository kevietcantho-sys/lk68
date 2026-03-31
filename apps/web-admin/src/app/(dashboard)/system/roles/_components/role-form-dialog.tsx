'use client';

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { roleApi, adminApi } from '@/lib/api';
import { FormDialog } from '@/components/ui';
import { MenuTree } from './menu-tree';

interface RoleRow {
  id: number;
  name: string;
  menu_ids?: number[];
  [key: string]: unknown;
}

interface MenuItem {
  id: number;
  name: string;
  parent_id: number | null;
}

interface RoleFormDialogProps {
  open: boolean;
  role: RoleRow | null;
  onClose: () => void;
  onSuccess: () => void;
}

interface FormState {
  name: string;
  menu_ids: number[];
}

const defaultForm: FormState = {
  name: '',
  menu_ids: [],
};

export function RoleFormDialog({ open, role, onClose, onSuccess }: RoleFormDialogProps) {
  const [form, setForm] = useState<FormState>(defaultForm);
  const [menus, setMenus] = useState<MenuItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const isEdit = !!role;

  useEffect(() => {
    if (open) {
      (adminApi.getMenuAll() as unknown as Promise<MenuItem[]>)
        .then(setMenus)
        .catch(() => toast.error('Failed to load menus'));
    }
  }, [open]);

  useEffect(() => {
    if (open && role) {
      setForm({
        name: role.name || '',
        menu_ids: role.menu_ids || [],
      });
    } else if (open) {
      setForm(defaultForm);
    }
  }, [open, role]);

  const handleSubmit = async () => {
    if (!form.name.trim()) {
      toast.error('Name is required');
      return;
    }

    setIsLoading(true);
    try {
      await roleApi.save({
        id: isEdit ? role!.id : (null as unknown as number),
        name: form.name.trim(),
        menu_ids: form.menu_ids,
      } as Parameters<typeof roleApi.save>[0]);
      toast.success(isEdit ? 'Role updated' : 'Role created');
      onSuccess();
    } catch {
      toast.error(isEdit ? 'Failed to update role' : 'Failed to create role');
    } finally {
      setIsLoading(false);
    }
  };

  const inputClass = 'w-full h-9 px-3 text-sm rounded border border-input bg-background';

  return (
    <FormDialog
      open={open}
      onClose={onClose}
      onSubmit={handleSubmit}
      title={isEdit ? 'Edit Role' : 'Add Role'}
      isLoading={isLoading}
      size="lg"
    >
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">
            Name <span className="text-destructive">*</span>
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            className={inputClass}
            placeholder="Role name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Menu Permissions</label>
          <MenuTree
            menus={menus}
            selectedIds={form.menu_ids}
            onChange={(ids) => setForm((p) => ({ ...p, menu_ids: ids }))}
          />
        </div>
      </div>
    </FormDialog>
  );
}
