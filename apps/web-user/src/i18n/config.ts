export const locales = ['en-US', 'vi-VN', 'zh-TW'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'vi-VN';

export function getLocale(): Locale {
  if (typeof window === 'undefined') return defaultLocale;
  try {
    const stored = localStorage.getItem('locale');
    if (stored && locales.includes(stored as Locale)) return stored as Locale;
  } catch {
    // localStorage may be unavailable (e.g. SSR, privacy mode)
  }
  return defaultLocale;
}

export function setLocale(locale: Locale) {
  localStorage.setItem('locale', locale);
  window.location.reload();
}
