'use client';

import { useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import { useAdminStore } from '@/stores/admin';
import { adminApi } from '@/lib/api';
import { PageHeader } from '@/components/ui';

export default function AdminInfoPage() {
  const { admin, permissions } = useAdminStore();
  const [form, setForm] = useState({
    password_old: '',
    password_new: '',
    password_new_confirm: '',
  });
  const [loading, setLoading] = useState(false);

  const handleChangePassword = useCallback(async () => {
    if (!form.password_old) {
      toast.error('Current password is required');
      return;
    }
    if (!form.password_new) {
      toast.error('New password is required');
      return;
    }
    if (form.password_new.length < 6) {
      toast.error('New password must be at least 6 characters');
      return;
    }
    if (form.password_new !== form.password_new_confirm) {
      toast.error('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      await adminApi.changePassword({
        password_old: form.password_old,
        password_new: form.password_new,
        password_new_confirm: form.password_new_confirm,
      });
      toast.success('Password changed successfully');
      setForm({ password_old: '', password_new: '', password_new_confirm: '' });
    } catch {
      toast.error('Failed to change password');
    } finally {
      setLoading(false);
    }
  }, [form]);

  const inputClass = 'w-full h-9 px-3 text-sm rounded border border-input bg-background';

  const roleNames =
    admin?.admin_role
      ?.map((ar) => (ar as unknown as Record<string, unknown>).role)
      .filter(Boolean)
      .map((r) => (r as Record<string, unknown>).name as string)
      .join(', ') || '-';

  return (
    <div className="p-6 space-y-6">
      <PageHeader title="My Profile" description="Your admin account details" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-lg border border-border p-6 space-y-4">
          <h2 className="text-lg font-semibold">Account Info</h2>
          <div className="space-y-3">
            <div>
              <label className="block text-xs text-muted-foreground mb-1">Username</label>
              <p className="text-sm font-medium">{admin?.username || '-'}</p>
            </div>
            <div>
              <label className="block text-xs text-muted-foreground mb-1">Roles</label>
              <p className="text-sm">{roleNames}</p>
            </div>
            <div>
              <label className="block text-xs text-muted-foreground mb-1">
                Permissions Count
              </label>
              <p className="text-sm font-medium">{permissions.length}</p>
            </div>
            <div>
              <label className="block text-xs text-muted-foreground mb-1">Table ID</label>
              <p className="text-sm">{admin?.table_id ?? '-'}</p>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-lg border border-border p-6 space-y-4">
          <h2 className="text-lg font-semibold">Change Password</h2>
          <div className="space-y-3">
            <div>
              <label className="block text-sm font-medium mb-1">Current Password</label>
              <input
                type="password"
                value={form.password_old}
                onChange={(e) => setForm((p) => ({ ...p, password_old: e.target.value }))}
                className={inputClass}
                placeholder="Enter current password"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">New Password</label>
              <input
                type="password"
                value={form.password_new}
                onChange={(e) => setForm((p) => ({ ...p, password_new: e.target.value }))}
                className={inputClass}
                placeholder="Enter new password"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Confirm New Password</label>
              <input
                type="password"
                value={form.password_new_confirm}
                onChange={(e) =>
                  setForm((p) => ({ ...p, password_new_confirm: e.target.value }))
                }
                className={inputClass}
                placeholder="Confirm new password"
              />
            </div>
          </div>
          <div className="pt-2">
            <button
              onClick={handleChangePassword}
              disabled={loading}
              className="h-9 px-6 text-sm rounded bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
            >
              {loading ? 'Changing...' : 'Change Password'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
