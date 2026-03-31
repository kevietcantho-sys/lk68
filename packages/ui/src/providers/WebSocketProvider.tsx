'use client';

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';
import { getWebSocketService } from '../hooks/useWebSocket';
import { getAuthStore } from '../hooks/useAuth';

// ---------------------------------------------------------------------------
// WebSocket context
// ---------------------------------------------------------------------------

type WebSocketServiceType = ReturnType<typeof getWebSocketService>;

const WebSocketContext = createContext<WebSocketServiceType | null>(null);

export interface WebSocketProviderProps {
  children: ReactNode;
  /** Override WS URL (defaults to NEXT_PUBLIC_WS_URL env var) */
  url?: string;
  /** Whether this is an admin connection (uses admin_login) */
  isAdmin?: boolean;
}

export function WebSocketProvider({
  children,
  url,
  isAdmin = false,
}: WebSocketProviderProps) {
  const serviceRef = useRef(getWebSocketService());

  // Connect on mount
  useEffect(() => {
    const wsUrl =
      url ?? process.env.NEXT_PUBLIC_WS_URL;

    if (!wsUrl) return;

    const svc = serviceRef.current;
    svc.connect(wsUrl);

    return () => {
      svc.disconnect();
    };
  }, [url]);

  // Auto-login when token becomes available
  useEffect(() => {
    const svc = serviceRef.current;
    const store = getAuthStore();

    const tryLogin = () => {
      const { token } = store.getState();
      if (token && svc.isConnected) {
        if (isAdmin) {
          svc.adminLogin(token);
        } else {
          svc.login(token);
        }
      }
    };

    // Listen for connection events
    svc.on('connected', tryLogin);

    // Subscribe to auth store changes
    const unsub = store.subscribe((state) => {
      if (state.token && svc.isConnected) {
        if (isAdmin) {
          svc.adminLogin(state.token);
        } else {
          svc.login(state.token);
        }
      }
    });

    // Try login immediately if already connected + authenticated
    tryLogin();

    return () => {
      svc.off('connected', tryLogin);
      unsub();
    };
  }, [isAdmin]);

  return (
    <WebSocketContext.Provider value={serviceRef.current}>
      {children}
    </WebSocketContext.Provider>
  );
}

export function useWebSocketContext(): WebSocketServiceType {
  const ctx = useContext(WebSocketContext);
  if (!ctx) {
    throw new Error(
      'useWebSocketContext must be used within a WebSocketProvider',
    );
  }
  return ctx;
}
