'use client';

import { useRef } from 'react';
import { useStore } from 'zustand';
import { createAuthStore, type AuthStore } from '../stores/auth';

// ---------------------------------------------------------------------------
// Singleton auth store — shared across all consumers
// ---------------------------------------------------------------------------

let authStoreInstance: ReturnType<typeof createAuthStore> | null = null;

export function getAuthStore() {
  if (!authStoreInstance) {
    authStoreInstance = createAuthStore();
  }
  return authStoreInstance;
}

/**
 * React hook that provides access to the auth Zustand store.
 * Usage: `const { token, user, isAuthenticated, setToken, clearAuth } = useAuth();`
 */
export function useAuth(): AuthStore;
export function useAuth<T>(selector: (state: AuthStore) => T): T;
export function useAuth<T>(selector?: (state: AuthStore) => T) {
  const storeRef = useRef(getAuthStore());

  if (selector) {
    return useStore(storeRef.current, selector);
  }
  return useStore(storeRef.current);
}
