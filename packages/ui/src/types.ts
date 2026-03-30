// ---------------------------------------------------------------------------
// UI-specific types
// ---------------------------------------------------------------------------

export interface AppConfig {
  API_URL: string;
  WS_URL: string;
}

declare global {
  interface Window {
    __APP_CONFIG__?: AppConfig;
  }
}
