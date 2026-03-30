// ---------------------------------------------------------------------------
// @lk68/ui — barrel export
// ---------------------------------------------------------------------------

// Types
export type { AppConfig } from './types';

// Stores
export { createAuthStore, TOKEN_KEY } from './stores/auth';
export type { AuthState, AuthActions, AuthStore } from './stores/auth';

// Hooks
export { useAuth, getAuthStore } from './hooks/useAuth';
export { useWebSocket, getWebSocketService } from './hooks/useWebSocket';
export type { UseWebSocketReturn } from './hooks/useWebSocket';
export { usePagination } from './hooks/usePagination';
export type { UsePaginationReturn } from './hooks/usePagination';
export { useApiQuery } from './hooks/useApiQuery';
export type { UseApiQueryReturn } from './hooks/useApiQuery';

// Providers
export { AuthProvider, useAuthContext } from './providers/AuthProvider';
export type { AuthProviderProps, AuthContextValue } from './providers/AuthProvider';
export { WebSocketProvider, useWebSocketContext } from './providers/WebSocketProvider';
export type { WebSocketProviderProps } from './providers/WebSocketProvider';

// Components
export { LoadingSpinner } from './components/LoadingSpinner';
export type { LoadingSpinnerProps } from './components/LoadingSpinner';
export { StatusBadge } from './components/StatusBadge';
export type { StatusBadgeProps, BadgeVariant } from './components/StatusBadge';
export { ConfirmDialog } from './components/ConfirmDialog';
export type { ConfirmDialogProps } from './components/ConfirmDialog';
