'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import toast from 'react-hot-toast';
import { termsApi } from '@/lib/api';
import { PageHeader } from '@/components/ui';

interface Translation {
  language: string;
  title: string;
  content: string;
}

interface FormState {
  status: number;
  priority: number;
  version: string;
  translations: Translation[];
}

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'vi', label: 'Vietnamese' },
  { code: 'zh', label: 'Chinese' },
];

const defaultForm: FormState = {
  status: 1,
  priority: 0,
  version: '',
  translations: LANGUAGES.map((l) => ({ language: l.code, title: '', content: '' })),
};

export default function TermsEditPage() {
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
      (termsApi.getDetail(Number(editId)) as unknown as Promise<Record<string, unknown>>)
        .then((data) => {
          const translations = (data.translations as Translation[]) || [];
          const mapped = LANGUAGES.map((l) => {
            const found = translations.find((t) => t.language === l.code);
            return found || { language: l.code, title: '', content: '' };
          });
          setForm({
            status: (data.status as number) ?? 1,
            priority: (data.priority as number) ?? 0,
            version: (data.version as string) || '',
            translations: mapped,
          });
        })
        .catch(() => toast.error('Failed to load terms'))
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
      await termsApi.save({
        ...(isEdit ? { id: Number(editId) } : {}),
        status: form.status,
        priority: form.priority,
        version: form.version || undefined,
        translations: form.translations,
      } as Parameters<typeof termsApi.save>[0]);
      toast.success(isEdit ? 'Terms updated' : 'Terms created');
      router.push('/operation/terms');
    } catch {
      toast.error('Failed to save terms');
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
        title={isEdit ? 'Edit Terms' : 'Create Terms'}
        description={isEdit ? `Editing terms #${editId}` : 'Create new terms and agreements'}
        actions={
          <button
            onClick={() => router.push('/operation/terms')}
            className="h-9 px-4 text-sm rounded border border-input hover:bg-muted flex items-center gap-1.5"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        }
      />

      <div className="bg-card rounded-lg border border-border p-6 space-y-4">
        <div className="grid grid-cols-3 gap-4">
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
            <label className="block text-sm font-medium mb-1">Priority</label>
            <input
              type="number"
              value={form.priority}
              onChange={(e) => setForm((p) => ({ ...p, priority: Number(e.target.value) }))}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Version</label>
            <input
              type="text"
              value={form.version}
              onChange={(e) => setForm((p) => ({ ...p, version: e.target.value }))}
              className={inputClass}
              placeholder="e.g. 1.0"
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
