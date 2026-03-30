'use client';

import { createStore } from 'zustand/vanilla';
import type { User, Admin } from '@lk68/types';

// ---------------------------------------------------------------------------
// Auth store
// ---------------------------------------------------------------------------

export const TOKEN_KEY = 'AccessToken';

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
      const storage = rememberMe ? localStorage : sessionStorage;
      storage.setItem(TOKEN_KEY, token);
      set({ token, isAuthenticated: true, rememberMe });
    },

    clearAuth: () => {
      localStorage.removeItem(TOKEN_KEY);
      sessionStorage.removeItem(TOKEN_KEY);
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
      const token =
        localStorage.getItem(TOKEN_KEY) ??
        sessionStorage.getItem(TOKEN_KEY);

      if (token) {
        const rememberMe = localStorage.getItem(TOKEN_KEY) !== null;
        set({ token, isAuthenticated: true, isLoading: false, rememberMe });
      } else {
        set({ isLoading: false });
      }
    },

    setLoading: (loading: boolean) => {
      set({ isLoading: loading });
    },
  }));
