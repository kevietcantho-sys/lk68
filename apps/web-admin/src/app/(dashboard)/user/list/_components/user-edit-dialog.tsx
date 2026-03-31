'use client';

import { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import { usersApi } from '@/lib/api';
import { FormDialog } from '@/components/ui';

interface UserRow extends Record<string, unknown> {
  id: number;
  username: string;
  realname: string;
  phone: string;
}

interface Props {
  open: boolean;
  user: UserRow | null;
  onClose: () => void;
  onSuccess: () => void;
}

export function UserEditDialog({ open, user, onClose, onSuccess }: Props) {
  const [form, setForm] = useState({ username: '', realname: '', phone: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setForm({
        username: user.username ?? '',
        realname: user.realname ?? '',
        phone: user.phone ?? '',
        password: '',
      });
    }
  }, [user]);

  const handleChange = useCallback((key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleSubmit = useCallback(async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      const payload: { id: number; username?: string; realname?: string; phone?: string; password?: string } = {
        id: user.id,
        username: form.username,
        realname: form.realname,
        phone: form.phone,
      };
      if (form.password.trim()) {
        payload.password = form.password;
      }
      await usersApi.update(payload);
      toast.success('User updated successfully');
      onSuccess();
    } catch {
      toast.error('Failed to update user');
    } finally {
      setIsLoading(false);
    }
  }, [user, form, onSuccess]);

  const fields = [
    { key: 'username', label: 'Username', placeholder: 'Enter username' },
    { key: 'realname', label: 'Real Name', placeholder: 'Enter real name' },
    { key: 'phone', label: 'Phone', placeholder: 'Enter phone number' },
    { key: 'password', label: 'Password', placeholder: 'Leave blank to keep current', type: 'password' },
  ];

  return (
    <FormDialog
      open={open}
      onClose={onClose}
      onSubmit={handleSubmit}
      title="Edit User"
      isLoading={isLoading}
    >
      {fields.map((f) => (
        <div key={f.key}>
          <label className="block text-sm font-medium mb-1">{f.label}</label>
          <input
            type={f.type ?? 'text'}
            value={form[f.key as keyof typeof form]}
            onChange={(e) => handleChange(f.key, e.target.value)}
            placeholder={f.placeholder}
            className="w-full h-9 px-3 text-sm rounded border border-input bg-background"
          />
        </div>
      ))}
    </FormDialog>
  );
}
