'use client';

import {
  createContext,
  useContext,
  useEffect,
  type ReactNode,
} from 'react';
import type { User, Admin } from '@lk68/types';
import { getAuthStore } from '../hooks/useAuth';
import { useAuth } from '../hooks/useAuth';

// ---------------------------------------------------------------------------
// Auth context
// ---------------------------------------------------------------------------

export interface AuthContextValue {
  user: User | Admin | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string, rememberMe?: boolean) => void;
  logout: () => void;
  setUser: (user: User | Admin | null) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export interface AuthProviderProps {
  children: ReactNode;
  /** Optional callback invoked when an api-client receives a 401 */
  onUnauthorized?: () => void;
  /** Optional function to configure api-client token getter */
  configureApiClient?: (getToken: () => string | null) => void;
}

export function AuthProvider({
  children,
  onUnauthorized,
  configureApiClient,
}: AuthProviderProps) {
  const { token, user, isAuthenticated, isLoading, setToken, clearAuth, setUser } =
    useAuth();

  // Initialize auth state from storage on mount
  useEffect(() => {
    const store = getAuthStore();
    store.getState().initialize();
  }, []);

  // Configure api-client integration
  useEffect(() => {
    if (configureApiClient) {
      configureApiClient(() => getAuthStore().getState().token);
    }
  }, [configureApiClient]);

  // Handle unauthorized callback
  useEffect(() => {
    if (onUnauthorized) {
      // Store ref so api-client can call it
      (window as unknown as Record<string, unknown>).__LK68_ON_UNAUTHORIZED__ = onUnauthorized;
    }
    return () => {
      delete (window as unknown as Record<string, unknown>).__LK68_ON_UNAUTHORIZED__;
    };
  }, [onUnauthorized]);

  const login = (newToken: string, rememberMe?: boolean) => {
    setToken(newToken, rememberMe);
  };

  const logout = () => {
    clearAuth();
    onUnauthorized?.();
  };

  return (
    <AuthContext.Provider
      value={{ user, token, isAuthenticated, isLoading, login, logout, setUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return ctx;
}
