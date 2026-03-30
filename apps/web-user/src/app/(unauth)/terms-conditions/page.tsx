'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Skeleton } from '@nextui-org/react';
import { ArrowLeft } from 'lucide-react';
import { createHttpClient, createContentApi } from '@lk68/api-client';
import { getLocale } from '@/i18n/config';
import type { TermsAgreement } from '@lk68/types';

export default function TermsConditionsPage() {
  const tPolicy = useTranslations('policy');
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    const fetch = async () => {
      try {
        const http = createHttpClient();
        const contentApi = createContentApi(http);
        const res = await contentApi.getTerms({ limit: 1 });
        const list = (res as unknown as { list: TermsAgreement[] }).list;
        if (!list?.length) return;

        const item = list[0];
        const locale = getLocale();
        const translations = item.translations ?? [];
        const matched =
          translations.find((tr) => tr.language === locale) ??
          translations.find((tr) => tr.language.startsWith('en')) ??
          translations[0];

        if (matched) {
          setTitle(matched.title);
          setContent(matched.content);
        } else {
          setTitle(item.title ?? '');
          setContent(item.content ?? '');
        }
      } catch {
        // silently fail
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, []);

  return (
    <div className="min-h-screen bg-background p-4">
      <button onClick={() => router.back()} className="mb-4 flex items-center gap-1 text-sm text-gray-400">
        <ArrowLeft size={18} /> {tPolicy('termsConditions')}
      </button>

      {loading ? (
        <div className="flex flex-col gap-3">
          <Skeleton className="h-8 w-3/4 rounded-lg" />
          <Skeleton className="h-4 w-full rounded-lg" />
          <Skeleton className="h-4 w-full rounded-lg" />
          <Skeleton className="h-4 w-5/6 rounded-lg" />
          <Skeleton className="h-4 w-full rounded-lg" />
          <Skeleton className="h-4 w-4/5 rounded-lg" />
        </div>
      ) : (
        <>
          <h1 className="mb-6 text-xl font-bold">{title || tPolicy('termsConditions')}</h1>
          {content ? (
            <div
              className="prose prose-invert max-w-none text-sm text-gray-300 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          ) : (
            <p className="text-sm text-gray-400">No content available.</p>
          )}
        </>
      )}
    </div>
  );
}
