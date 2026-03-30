'use client';

import { useState, useRef, useEffect } from 'react';
import { Globe } from 'lucide-react';
import { getLocale, setLocale, locales, type Locale } from '@/i18n';
import { cn } from '@/lib/utils';

const LOCALE_LABELS: Record<Locale, string> = {
  'en-US': 'English',
  'vi-VN': 'Tieng Viet',
  'zh-TW': '繁體中文',
};

export function LanguageSelector() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<Locale>('en-US');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrent(getLocale());
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
      >
        <Globe className="h-4 w-4" />
        <span className="hidden sm:inline">{LOCALE_LABELS[current]}</span>
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-1 min-w-[120px] rounded-md border border-border bg-white py-1 shadow-md">
          {locales.map((locale) => (
            <button
              key={locale}
              onClick={() => setLocale(locale)}
              className={cn(
                'w-full px-3 py-1.5 text-left text-sm hover:bg-accent',
                locale === current && 'font-medium text-primary'
              )}
            >
              {LOCALE_LABELS[locale]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
