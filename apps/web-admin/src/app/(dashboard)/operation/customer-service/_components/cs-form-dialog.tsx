'use client';

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { customerServiceApi } from '@/lib/api';
import { FormDialog } from '@/components/ui';

interface CsRow {
  id: number;
  type: string;
  name: string;
  link: string;
  remark: string | null;
  [key: string]: unknown;
}

interface CsFormDialogProps {
  open: boolean;
  item: CsRow | null;
  onClose: () => void;
  onSuccess: () => void;
}

interface FormState {
  type: string;
  name: string;
  link: string;
  remark: string;
}

const defaultForm: FormState = {
  type: 'telegram',
  name: '',
  link: '',
  remark: '',
};

const typeOptions = ['telegram', 'whatsapp', 'zalo', 'phone', 'other'];

export function CsFormDialog({ open, item, onClose, onSuccess }: CsFormDialogProps) {
  const [form, setForm] = useState<FormState>(defaultForm);
  const [isLoading, setIsLoading] = useState(false);
  const isEdit = !!item;

  useEffect(() => {
    if (open && item) {
      setForm({
        type: item.type || 'telegram',
        name: item.name || '',
        link: item.link || '',
        remark: item.remark || '',
      });
    } else if (open) {
      setForm(defaultForm);
    }
  }, [open, item]);

  const handleSubmit = async () => {
    if (!form.name.trim()) {
      toast.error('Name is required');
      return;
    }
    if (!form.link.trim()) {
      toast.error('Link is required');
      return;
    }

    setIsLoading(true);
    try {
      const payload = {
        type: form.type,
        name: form.name.trim(),
        link: form.link.trim(),
        remark: form.remark.trim() || undefined,
      };

      if (isEdit) {
        await customerServiceApi.update({ id: item!.id, ...payload } as Parameters<
          typeof customerServiceApi.update
        >[0]);
        toast.success('Customer service updated');
      } else {
        await customerServiceApi.create(
          payload as Parameters<typeof customerServiceApi.create>[0],
        );
        toast.success('Customer service created');
      }
      onSuccess();
    } catch {
      toast.error(isEdit ? 'Failed to update' : 'Failed to create');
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
      title={isEdit ? 'Edit Customer Service' : 'Add Customer Service'}
      isLoading={isLoading}
    >
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Type</label>
          <select
            value={form.type}
            onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
            className={inputClass}
          >
            {typeOptions.map((t) => (
              <option key={t} value={t}>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Name <span className="text-destructive">*</span>
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            className={inputClass}
            placeholder="Service name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Link <span className="text-destructive">*</span>
          </label>
          <input
            type="text"
            value={form.link}
            onChange={(e) => setForm((p) => ({ ...p, link: e.target.value }))}
            className={inputClass}
            placeholder="https://..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Remark</label>
          <textarea
            value={form.remark}
            onChange={(e) => setForm((p) => ({ ...p, remark: e.target.value }))}
            className="w-full px-3 py-2 text-sm rounded border border-input bg-background min-h-[80px] resize-y"
            placeholder="Optional notes"
          />
        </div>
      </div>
    </FormDialog>
  );
}
