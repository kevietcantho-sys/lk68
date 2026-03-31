'use client';

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { bannerApi } from '@/lib/api';
import { FormDialog } from '@/components/ui';

interface BannerRow {
  id: number;
  title: string;
  image: string;
  type: string;
  link: string;
  status: number;
  [key: string]: unknown;
}

interface BannerFormDialogProps {
  open: boolean;
  banner: BannerRow | null;
  onClose: () => void;
  onSuccess: () => void;
}

interface FormState {
  title: string;
  image: string;
  type: string;
  link: string;
  status: number;
}

const defaultForm: FormState = {
  title: '',
  image: '',
  type: '',
  link: '',
  status: 1,
};

export function BannerFormDialog({ open, banner, onClose, onSuccess }: BannerFormDialogProps) {
  const [form, setForm] = useState<FormState>(defaultForm);
  const [isLoading, setIsLoading] = useState(false);
  const isEdit = !!banner;

  useEffect(() => {
    if (open && banner) {
      setForm({
        title: banner.title || '',
        image: banner.image || '',
        type: banner.type || '',
        link: banner.link || '',
        status: banner.status ?? 1,
      });
    } else if (open) {
      setForm(defaultForm);
    }
  }, [open, banner]);

  const handleSubmit = async () => {
    if (!form.title.trim()) {
      toast.error('Title is required');
      return;
    }
    if (!form.image.trim()) {
      toast.error('Image URL is required');
      return;
    }

    setIsLoading(true);
    try {
      if (isEdit) {
        await bannerApi.update({
          id: banner!.id,
          title: form.title.trim(),
          image: form.image.trim(),
          type: form.type || undefined,
          link: form.link || undefined,
          status: form.status,
        } as Parameters<typeof bannerApi.update>[0]);
        toast.success('Banner updated');
      } else {
        await bannerApi.create({
          title: form.title.trim(),
          image: form.image.trim(),
          type: form.type || undefined,
          link: form.link || undefined,
          status: form.status,
        } as Parameters<typeof bannerApi.create>[0]);
        toast.success('Banner created');
      }
      onSuccess();
    } catch {
      toast.error(isEdit ? 'Failed to update banner' : 'Failed to create banner');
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
      title={isEdit ? 'Edit Banner' : 'Add Banner'}
      isLoading={isLoading}
    >
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">
            Title <span className="text-destructive">*</span>
          </label>
          <input
            type="text"
            value={form.title}
            onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
            className={inputClass}
            placeholder="Banner title"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Image URL <span className="text-destructive">*</span>
          </label>
          <input
            type="text"
            value={form.image}
            onChange={(e) => setForm((p) => ({ ...p, image: e.target.value }))}
            className={inputClass}
            placeholder="https://..."
          />
          {form.image && (
            <img
              src={form.image}
              alt="preview"
              className="mt-2 max-w-[200px] h-auto rounded border border-border"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Type</label>
          <input
            type="text"
            value={form.type}
            onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
            className={inputClass}
            placeholder="e.g. external, app"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Link</label>
          <input
            type="text"
            value={form.link}
            onChange={(e) => setForm((p) => ({ ...p, link: e.target.value }))}
            className={inputClass}
            placeholder="https://..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Status</label>
          <select
            value={form.status}
            onChange={(e) => setForm((p) => ({ ...p, status: Number(e.target.value) }))}
            className={inputClass}
          >
            <option value={1}>Active</option>
            <option value={0}>Inactive</option>
          </select>
        </div>
      </div>
    </FormDialog>
  );
}
