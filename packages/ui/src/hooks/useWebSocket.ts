'use client';

import { useEffect, useRef, useCallback, useState } from 'react';
import type { WsMessage } from '@lk68/types';

// ---------------------------------------------------------------------------
// Lightweight WebSocket service
// ---------------------------------------------------------------------------

type MessageHandler = (msg: WsMessage) => void;

class WebSocketService {
  private ws: WebSocket | null = null;
  private handlers = new Map<string, Set<MessageHandler>>();
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private _url: string | null = null;
  private _isConnected = false;

  get isConnected() {
    return this._isConnected;
  }

  connect(url: string) {
    if (this.ws?.readyState === WebSocket.OPEN && this._url === url) return;

    this._url = url;
    this.disconnect();

    try {
      this.ws = new WebSocket(url);

      this.ws.onopen = () => {
        this._isConnected = true;
        this.emit('connected', { type: 'connected' });
      };

      this.ws.onmessage = (event) => {
        try {
          const msg: WsMessage = JSON.parse(event.data as string);
          this.emit(msg.type, msg);
        } catch {
          // ignore malformed messages
        }
      };

      this.ws.onclose = () => {
        this._isConnected = false;
        this.emit('disconnected', { type: 'disconnected' });
        this.scheduleReconnect();
      };

      this.ws.onerror = () => {
        this.ws?.close();
      };
    } catch {
      this.scheduleReconnect();
    }
  }

  disconnect() {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.ws) {
      this.ws.onclose = null;
      this.ws.onerror = null;
      this.ws.onmessage = null;
      this.ws.close();
      this.ws = null;
    }
    this._isConnected = false;
  }

  send(type: string, data?: unknown) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({ type, data }));
    }
  }

  login(token: string) {
    this.send('login', { token });
  }

  adminLogin(token: string) {
    this.send('admin_login', { token });
  }

  subscribe(tableId: number) {
    this.send('subscribe', { tableId });
  }

  unsubscribe(tableId: number) {
    this.send('unsubscribe', { tableId });
  }

  on(type: string, handler: MessageHandler) {
    if (!this.handlers.has(type)) {
      this.handlers.set(type, new Set());
    }
    this.handlers.get(type)!.add(handler);
  }

  off(type: string, handler: MessageHandler) {
    this.handlers.get(type)?.delete(handler);
  }

  private emit(type: string, msg: WsMessage) {
    this.handlers.get(type)?.forEach((h) => h(msg));
    // Also emit to wildcard listeners
    this.handlers.get('*')?.forEach((h) => h(msg));
  }

  private scheduleReconnect() {
    if (this.reconnectTimer || !this._url) return;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      if (this._url) this.connect(this._url);
    }, 3000);
  }
}

// ---------------------------------------------------------------------------
// Singleton instance
// ---------------------------------------------------------------------------

let wsInstance: WebSocketService | null = null;

export function getWebSocketService() {
  if (!wsInstance) {
    wsInstance = new WebSocketService();
  }
  return wsInstance;
}

// ---------------------------------------------------------------------------
// React hook
// ---------------------------------------------------------------------------

export interface UseWebSocketReturn {
  isConnected: boolean;
  send: (type: string, data?: unknown) => void;
  subscribe: (tableId: number) => void;
  unsubscribe: (tableId: number) => void;
  on: (type: string, handler: MessageHandler) => void;
  off: (type: string, handler: MessageHandler) => void;
  login: (token: string) => void;
  adminLogin: (token: string) => void;
  disconnect: () => void;
}

export function useWebSocket(url?: string): UseWebSocketReturn {
  const serviceRef = useRef(getWebSocketService());
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const svc = serviceRef.current;

    const onConnect = () => setIsConnected(true);
    const onDisconnect = () => setIsConnected(false);

    svc.on('connected', onConnect);
    svc.on('disconnected', onDisconnect);

    if (url) {
      svc.connect(url);
      setIsConnected(svc.isConnected);
    }

    return () => {
      svc.off('connected', onConnect);
      svc.off('disconnected', onDisconnect);
    };
  }, [url]);

  const send = useCallback((type: string, data?: unknown) => {
    serviceRef.current.send(type, data);
  }, []);

  const subscribe = useCallback((tableId: number) => {
    serviceRef.current.subscribe(tableId);
  }, []);

  const unsubscribe = useCallback((tableId: number) => {
    serviceRef.current.unsubscribe(tableId);
  }, []);

  const on = useCallback((type: string, handler: MessageHandler) => {
    serviceRef.current.on(type, handler);
  }, []);

  const off = useCallback((type: string, handler: MessageHandler) => {
    serviceRef.current.off(type, handler);
  }, []);

  const login = useCallback((token: string) => {
    serviceRef.current.login(token);
  }, []);

  const adminLogin = useCallback((token: string) => {
    serviceRef.current.adminLogin(token);
  }, []);

  const disconnect = useCallback(() => {
    serviceRef.current.disconnect();
  }, []);

  return {
    isConnected,
    send,
    subscribe,
    unsubscribe,
    on,
    off,
    login,
    adminLogin,
    disconnect,
  };
}
