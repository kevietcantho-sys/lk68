import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';

// ---------------------------------------------------------------------------
// Token & auth callbacks (set once at app bootstrap)
// ---------------------------------------------------------------------------

let tokenGetter: (() => string | null) | null = null;
let onUnauthorized: (() => void) | null = null;

export function setTokenGetter(fn: () => string | null) {
  tokenGetter = fn;
}

export function setOnUnauthorized(fn: () => void) {
  onUnauthorized = fn;
}

// ---------------------------------------------------------------------------
// Axios factory
// ---------------------------------------------------------------------------

declare global {
  interface Window {
    __APP_CONFIG__?: { API_URL?: string };
  }
}

export function createHttpClient(baseURL?: string): AxiosInstance {
  const resolvedBaseURL =
    baseURL ??
    (typeof window !== 'undefined' ? window.__APP_CONFIG__?.API_URL : undefined) ??
    '';

  const http = axios.create({ baseURL: resolvedBaseURL });

  // ---- request interceptor ----
  http.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    // Auth token
    const token = tokenGetter?.();
    if (token) {
      config.headers.set('Authorization', `Bearer ${token}`);
    }

    // Language
    if (typeof window !== 'undefined') {
      const lang = localStorage.getItem('locale') || 'vi-VN';
      config.headers.set('lang', lang);
    }

    // Cache
    config.headers.set('Cache-Control', 'no-cache');

    return config;
  });

  // ---- response interceptor ----
  http.interceptors.response.use(
    (response) => {
      const body = response.data;

      // Unwrap { code, msg, data } envelope
      if (body && typeof body === 'object' && 'code' in body) {
        if (body.code === 0) {
          return body.data;
        }
        // Business error
        const err = new Error(body.msg || 'Request failed') as Error & {
          code: number;
        };
        err.code = body.code;
        return Promise.reject(err);
      }

      // Non-enveloped response — return as-is
      return body;
    },
    (error) => {
      if (error.response?.status === 401) {
        onUnauthorized?.();
      }
      return Promise.reject(error);
    },
  );

  return http;
}
