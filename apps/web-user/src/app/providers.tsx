'use client';

import { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '@lk68/ui';
import { WebSocketProvider } from '@lk68/ui';
import { setTokenGetter, setOnUnauthorized } from '@lk68/api-client';
import { getAuthStore } from '@lk68/ui';

export function AppProviders({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  const handleUnauthorized = useCallback(() => {
    getAuthStore().getState().clearAuth();
    router.replace('/signin');
  }, [router]);

  const handleConfigureApiClient = useCallback(
    (getToken: () => string | null) => {
      setTokenGetter(getToken);
      setOnUnauthorized(() => {
        handleUnauthorized();
      });
    },
    [handleUnauthorized],
  );

  return (
    <AuthProvider
      onUnauthorized={handleUnauthorized}
      configureApiClient={handleConfigureApiClient}
    >
      <WebSocketProvider>
        {children}
        <Toaster
          position="top-center"
          toastOptions={{
            style: {
              background: '#1E1F26',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.1)',
            },
          }}
        />
      </WebSocketProvider>
    </AuthProvider>
  );
}
