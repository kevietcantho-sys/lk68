'use client';

import { createStore } from 'zustand/vanilla';
import type { User, Admin } from '@lk68/types';

// ---------------------------------------------------------------------------
// Auth store
// ---------------------------------------------------------------------------

export const TOKEN_KEY = 'AccessToken';
const REMEMBER_DAYS = 30;

function isBrowser() {
  return typeof document !== 'undefined';
}

function setCookie(name: string, value: string, days?: number) {
  if (!isBrowser()) return;
  const parts = [`${name}=${encodeURIComponent(value)}`, 'Path=/', 'SameSite=Lax'];
  if (days != null) {
    const maxAge = days * 24 * 60 * 60;
    parts.push(`Max-Age=${maxAge}`);
  }
  if (window.location.protocol === 'https:') parts.push('Secure');
  document.cookie = parts.join('; ');
}

function getCookie(name: string): string | null {
  if (!isBrowser()) return null;
  const match = document.cookie
    .split('; ')
    .find((row) => row.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.split('=').slice(1).join('=')) : null;
}

function deleteCookie(name: string) {
  if (!isBrowser()) return;
  document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax`;
}

export interface AuthState {
  token: string | null;
  user: User | Admin | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  rememberMe: boolean;
}

export interface AuthActions {
  setToken: (token: string, rememberMe?: boolean) => void;
  clearAuth: () => void;
  setUser: (user: User | Admin | null) => void;
  initialize: () => void;
  setLoading: (loading: boolean) => void;
}

export type AuthStore = AuthState & AuthActions;

export const createAuthStore = () =>
  createStore<AuthStore>((set) => ({
    // State
    token: null,
    user: null,
    isAuthenticated: false,
    isLoading: true,
    rememberMe: false,

    // Actions
    setToken: (token: string, rememberMe = false) => {
      setCookie(TOKEN_KEY, token, rememberMe ? REMEMBER_DAYS : undefined);
      set({ token, isAuthenticated: true, rememberMe });
    },

    clearAuth: () => {
      deleteCookie(TOKEN_KEY);
      // Best-effort cleanup of legacy storage from older releases.
      if (isBrowser()) {
        try {
          localStorage.removeItem(TOKEN_KEY);
          sessionStorage.removeItem(TOKEN_KEY);
        } catch {}
      }
      set({
        token: null,
        user: null,
        isAuthenticated: false,
        rememberMe: false,
      });
    },

    setUser: (user: User | Admin | null) => {
      set({ user });
    },

    initialize: () => {
      let token = getCookie(TOKEN_KEY);
      let rememberMe = !!token;

      // Migrate from legacy localStorage / sessionStorage if present.
      if (!token && isBrowser()) {
        try {
          const legacyLocal = localStorage.getItem(TOKEN_KEY);
          const legacySession = sessionStorage.getItem(TOKEN_KEY);
          token = legacyLocal ?? legacySession;
          rememberMe = legacyLocal !== null;
          if (token) {
            setCookie(TOKEN_KEY, token, rememberMe ? REMEMBER_DAYS : undefined);
            localStorage.removeItem(TOKEN_KEY);
            sessionStorage.removeItem(TOKEN_KEY);
          }
        } catch {}
      }

      if (token) {
        set({ token, isAuthenticated: true, isLoading: false, rememberMe });
      } else {
        set({ isLoading: false });
      }
    },

    setLoading: (loading: boolean) => {
      set({ isLoading: loading });
    },
  }));
