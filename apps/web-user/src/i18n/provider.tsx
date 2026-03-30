'use client';

import { useEffect, useState } from 'react';
import { NextIntlClientProvider } from 'next-intl';
import { getLocale, type Locale } from './config';

type Messages = Record<string, unknown>;

const messageImports: Record<Locale, () => Promise<Messages>> = {
  'en-US': () => import('./messages/en-US.json').then((m) => m.default),
  'vi-VN': () => import('./messages/vi-VN.json').then((m) => m.default),
  'zh-TW': () => import('./messages/zh-TW.json').then((m) => m.default),
};

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocale] = useState<Locale | null>(null);
  const [messages, setMessages] = useState<Messages | null>(null);

  useEffect(() => {
    const currentLocale = getLocale();
    messageImports[currentLocale]().then((msgs) => {
      setLocale(currentLocale);
      setMessages(msgs);
    });
  }, []);

  if (!locale || !messages) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
      </div>
    );
  }

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      {children}
    </NextIntlClientProvider>
  );
}
