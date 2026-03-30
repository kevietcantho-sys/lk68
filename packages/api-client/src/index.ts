// ---------------------------------------------------------------------------
// @lk68/api-client — barrel export
// ---------------------------------------------------------------------------

export { createHttpClient, setTokenGetter, setOnUnauthorized } from './http';
export { WebSocketService } from './websocket';
export type { WsMessageHandler, WsState } from './websocket';
export * from './modules';
