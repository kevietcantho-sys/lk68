// ---------------------------------------------------------------------------
// WebSocketService — framework-agnostic, clean TypeScript rewrite
// ---------------------------------------------------------------------------

export type WsMessageHandler = (payload: unknown) => void;

export interface WsState {
  isConnected: boolean;
  isConnecting: boolean;
  clientId: string | null;
  adminId: string | null;
  lastError: string | null;
}

export class WebSocketService {
  private ws: WebSocket | null = null;
  private shouldReconnect = false;
  private reconnectTimer: ReturnType<typeof setTimeout> | null = null;
  private pingTimer: ReturnType<typeof setInterval> | null = null;
  private readonly reconnectDelay = 3000;
  private messageHandlers = new Map<string, Set<WsMessageHandler>>();
  private subscriptions = new Map<string, { topic: string; data: unknown }>();
  private baseUrl = '';

  state: WsState = {
    isConnected: false,
    isConnecting: false,
    clientId: null,
    adminId: null,
    lastError: null,
  };

  // ------ public API ------

  connect(baseUrl: string): void {
    if (typeof WebSocket === 'undefined' || !baseUrl) return;
    this.baseUrl = baseUrl;
    this.shouldReconnect = true;
    this.doConnect();
  }

  disconnect(): void {
    this.shouldReconnect = false;
    this.clearReconnectTimer();
    this.stopPing();
    this.resetState();
    if (this.ws) {
      try {
        this.ws.close();
      } catch {
        // ignore
      }
      this.ws = null;
    }
    this.subscriptions.clear();
  }

  send(message: Record<string, unknown>): boolean {
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      return false;
    }
    try {
      this.ws.send(JSON.stringify(message));
      return true;
    } catch {
      return false;
    }
  }

  on(type: string, handler: WsMessageHandler): () => void {
    if (!this.messageHandlers.has(type)) {
      this.messageHandlers.set(type, new Set());
    }
    this.messageHandlers.get(type)!.add(handler);
    return () => this.off(type, handler);
  }

  off(type: string, handler: WsMessageHandler): void {
    this.messageHandlers.get(type)?.delete(handler);
  }

  subscribe(topic: string, data: unknown = {}): void {
    const key = `${topic}:${JSON.stringify(data)}`;
    if (this.subscriptions.has(key)) return;
    this.subscriptions.set(key, { topic, data });
    this.send({ type: 'subscribe', topic, data });
  }

  unsubscribe(topic: string, data: unknown = {}): void {
    const key = `${topic}:${JSON.stringify(data)}`;
    if (!this.subscriptions.has(key)) return;
    this.subscriptions.delete(key);
    this.send({ type: 'unsubscribe', topic, data });
  }

  login(token: string): void {
    this.send({ type: 'login', data: { token } });
  }

  adminLogin(token: string): void {
    this.send({ type: 'admin_login', data: { token } });
  }

  // ------ internals ------

  private doConnect(): void {
    if (!this.shouldReconnect) return;
    if (this.ws && (this.ws.readyState === WebSocket.OPEN || this.ws.readyState === WebSocket.CONNECTING)) {
      return;
    }

    try {
      const url = this.buildUrl(this.baseUrl);
      this.updateState({ isConnecting: true, lastError: null });

      this.ws = new WebSocket(url);
      this.ws.onopen = () => this.handleOpen();
      this.ws.onclose = () => this.handleClose();
      this.ws.onerror = (e) => this.handleError(e);
      this.ws.onmessage = (e) => this.handleMessage(e);
    } catch {
      this.scheduleReconnect();
    }
  }

  private buildUrl(base: string): string {
    const locale =
      typeof window !== 'undefined'
        ? localStorage.getItem('locale') || 'vi-VN'
        : 'vi-VN';
    const sep = base.includes('?') ? '&' : '?';
    return `${base}${sep}lang=${encodeURIComponent(locale)}`;
  }

  private handleOpen(): void {
    this.clearReconnectTimer();
    this.updateState({ isConnected: true, isConnecting: false, lastError: null });
    this.startPing();
    this.emit('open');
  }

  private handleClose(): void {
    this.resetState();
    this.stopPing();
    this.ws = null;
    this.emit('close');
    if (this.shouldReconnect) {
      this.scheduleReconnect();
    }
  }

  private handleError(event: Event): void {
    this.updateState({
      isConnected: false,
      isConnecting: false,
      lastError: (event as ErrorEvent)?.message || 'WebSocket error',
    });
    this.emit('error', event);
  }

  private handleMessage(event: MessageEvent): void {
    let payload: { type: string; data?: Record<string, unknown> };
    try {
      payload = JSON.parse(event.data as string);
    } catch {
      return;
    }

    const { type, data } = payload;

    if (type === 'connected') {
      this.updateState({ clientId: (data?.clientId as string) ?? null });
    } else if (type === 'login_success') {
      this.resubscribeAll();
    } else if (type === 'admin_login_success') {
      this.updateState({ adminId: (data?.adminId as string) ?? null });
      this.resubscribeAll();
    }

    this.emit(type, payload);
  }

  private emit(type: string, data?: unknown): void {
    const handlers = this.messageHandlers.get(type);
    if (!handlers) return;
    handlers.forEach((h) => {
      try {
        h(data);
      } catch (err) {
        console.error(`[WS] Error in "${type}" handler:`, err);
      }
    });
  }

  private startPing(): void {
    this.stopPing();
    this.pingTimer = setInterval(() => this.send({ type: 'ping' }), 10_000);
  }

  private stopPing(): void {
    if (this.pingTimer) {
      clearInterval(this.pingTimer);
      this.pingTimer = null;
    }
  }

  private scheduleReconnect(): void {
    if (!this.shouldReconnect || this.reconnectTimer) return;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      this.doConnect();
    }, this.reconnectDelay);
  }

  private clearReconnectTimer(): void {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
  }

  private resubscribeAll(): void {
    this.subscriptions.forEach(({ topic, data }) => {
      this.send({ type: 'subscribe', topic, data });
    });
  }

  private updateState(updates: Partial<WsState>): void {
    Object.assign(this.state, updates);
  }

  private resetState(): void {
    this.updateState({
      isConnected: false,
      isConnecting: false,
      clientId: null,
      adminId: null,
    });
  }
}
