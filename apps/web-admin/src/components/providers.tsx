'use client';

import { useCallback, type ReactNode } from 'react';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@lk68/ui';
import { setTokenGetter, setOnUnauthorized } from '@/lib/api';
import { I18nProvider } from '@/i18n';
import { useAdminStore } from '@/stores/admin';

export function AppProviders({ children }: { children: ReactNode }) {
  const clearAdmin = useAdminStore((s) => s.clearAdmin);

  const handleUnauthorized = useCallback(() => {
    clearAdmin();
    window.location.href = '/login';
  }, [clearAdmin]);

  const configureApiClient = useCallback((getToken: () => string | null) => {
    setTokenGetter(getToken);
    setOnUnauthorized(() => {
      const store = useAdminStore.getState();
      store.clearAdmin();
      window.location.href = '/login';
    });
  }, []);

  return (
    <I18nProvider>
      <AuthProvider
        onUnauthorized={handleUnauthorized}
        configureApiClient={configureApiClient}
      >
        {children}
        <Toaster position="top-right" />
      </AuthProvider>
    </I18nProvider>
  );
}
