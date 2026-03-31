'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { announcementApi } from '@/lib/api';
import { PageHeader } from '@/components/ui';

interface Translation {
  language: string;
  title: string;
  content: string;
}

interface FormState {
  status: number;
  type: number;
  priority: number;
  publish_time: string;
  translations: Translation[];
}

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'vi', label: 'Vietnamese' },
  { code: 'zh', label: 'Chinese' },
];

const defaultForm: FormState = {
  status: 1,
  type: 0,
  priority: 0,
  publish_time: '',
  translations: LANGUAGES.map((l) => ({ language: l.code, title: '', content: '' })),
};

export default function AnnouncementEditPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get('id');
  const isEdit = !!editId;

  const [form, setForm] = useState<FormState>(defaultForm);
  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  useEffect(() => {
    if (editId) {
      setFetching(true);
      (announcementApi.getDetail(Number(editId)) as unknown as Promise<Record<string, unknown>>)
        .then((data) => {
          const translations = (data.translations as Translation[]) || [];
          const mapped = LANGUAGES.map((l) => {
            const found = translations.find((t) => t.language === l.code);
            return found || { language: l.code, title: '', content: '' };
          });
          setForm({
            status: (data.status as number) ?? 1,
            type: (data.type as number) ?? 0,
            priority: (data.priority as number) ?? 0,
            publish_time: (data.publish_time as string) || '',
            translations: mapped,
          });
        })
        .catch(() => toast.error('Failed to load announcement'))
        .finally(() => setFetching(false));
    }
  }, [editId]);

  const updateTranslation = useCallback(
    (index: number, field: 'title' | 'content', value: string) => {
      setForm((prev) => {
        const translations = [...prev.translations];
        translations[index] = { ...translations[index], [field]: value };
        return { ...prev, translations };
      });
    },
    [],
  );

  const handleSubmit = useCallback(async () => {
    const firstTitle = form.translations.find((t) => t.title.trim());
    if (!firstTitle) {
      toast.error('At least one title is required');
      return;
    }
    setLoading(true);
    try {
      await announcementApi.save({
        ...(isEdit ? { id: Number(editId) } : {}),
        status: form.status,
        type: form.type,
        priority: form.priority,
        publish_time: form.publish_time || undefined,
        translations: form.translations,
      } as Parameters<typeof announcementApi.save>[0]);
      toast.success(isEdit ? 'Announcement updated' : 'Announcement created');
      router.push('/operation/announcements');
    } catch {
      toast.error('Failed to save announcement');
    } finally {
      setLoading(false);
    }
  }, [form, isEdit, editId, router]);

  const inputClass = 'w-full h-9 px-3 text-sm rounded border border-input bg-background';

  if (fetching) {
    return (
      <div className="p-6">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <PageHeader
        title={isEdit ? 'Edit Announcement' : 'Create Announcement'}
        description={isEdit ? `Editing announcement #${editId}` : 'Create a new announcement'}
        actions={
          <button
            onClick={() => router.push('/operation/announcements')}
            className="h-9 px-4 text-sm rounded border border-input hover:bg-muted flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        }
      />

      <div className="bg-card rounded-lg border border-border p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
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
          <div>
            <label className="block text-sm font-medium mb-1">Type</label>
            <select
              value={form.type}
              onChange={(e) => setForm((p) => ({ ...p, type: Number(e.target.value) }))}
              className={inputClass}
            >
              <option value={0}>General</option>
              <option value={1}>Urgent</option>
              <option value={2}>Maintenance</option>
              <option value={3}>Promotion</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Priority</label>
            <input
              type="number"
              value={form.priority}
              onChange={(e) => setForm((p) => ({ ...p, priority: Number(e.target.value) }))}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Publish Time</label>
            <input
              type="datetime-local"
              value={form.publish_time}
              onChange={(e) => setForm((p) => ({ ...p, publish_time: e.target.value }))}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">Content (Multilingual)</label>
          <div className="flex border-b border-border">
            {LANGUAGES.map((lang, i) => (
              <button
                key={lang.code}
                onClick={() => setActiveTab(i)}
                className={`px-4 py-2 text-sm font-medium border-b-2 -mb-px ${
                  activeTab === i
                    ? 'border-primary text-primary'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
          <div className="pt-4 space-y-3">
            <div>
              <label className="block text-sm mb-1">Title</label>
              <input
                type="text"
                value={form.translations[activeTab].title}
                onChange={(e) => updateTranslation(activeTab, 'title', e.target.value)}
                className={inputClass}
                placeholder={`Title in ${LANGUAGES[activeTab].label}`}
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Content</label>
              <textarea
                value={form.translations[activeTab].content}
                onChange={(e) => updateTranslation(activeTab, 'content', e.target.value)}
                className="w-full px-3 py-2 text-sm rounded border border-input bg-background min-h-[200px] resize-y"
                placeholder={`Content in ${LANGUAGES[activeTab].label}`}
              />
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-border">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="h-9 px-6 text-sm rounded bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
          >
            {loading ? 'Saving...' : isEdit ? 'Update' : 'Create'}
          </button>
        </div>
      </div>
    </div>
  );
}
