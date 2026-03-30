import type { GameRound, Table, BetOption, RoundBetOption } from './entities/game';
import type { LiveRoom } from './entities/system';
import type { UserBet } from './entities/user';
import type { PlaceBetDto } from './dto/game';

// ─── WS Error Codes ──────────────────────────────────────────────────────────

export enum WsErrorCode {
  NOT_AUTHENTICATED = 'NOT_AUTHENTICATED',
  INVALID_TOKEN = 'INVALID_TOKEN',
  USER_NOT_FOUND = 'USER_NOT_FOUND',
  CLIENT_NOT_FOUND = 'CLIENT_NOT_FOUND',
  INVALID_TOPIC = 'INVALID_TOPIC',
  MISSING_TABLE_ID = 'MISSING_TABLE_ID',
  ALREADY_SUBSCRIBED = 'ALREADY_SUBSCRIBED',
  TABLE_NOT_FOUND = 'TABLE_NOT_FOUND',
  SUBSCRIBE_ERROR = 'SUBSCRIBE_ERROR',
  INVALID_BET_DATA = 'INVALID_BET_DATA',
  BET_ERROR = 'BET_ERROR',
  ADMIN_ACTION_ERROR = 'ADMIN_ACTION_ERROR',
  UNKNOWN_MESSAGE_TYPE = 'UNKNOWN_MESSAGE_TYPE',
  INVALID_MESSAGE_FORMAT = 'INVALID_MESSAGE_FORMAT',
  LOGIN_ERROR = 'LOGIN_ERROR',
}

// ─── WS Subscription Topics ─────────────────────────────────────────────────

export type WsSubscriptionTopic = 'table' | 'table_control' | 'user';

// ─── Client → Server Messages ────────────────────────────────────────────────

export interface WsBaseMessage {
  type: string;
  topic?: string;
  data?: unknown;
}

export interface WsLoginMessage {
  type: 'login';
  data: { token: string };
}

export interface WsAdminLoginMessage {
  type: 'admin_login';
  data: { token: string };
}

export interface WsSubscribeMessage {
  type: 'subscribe';
  topic: 'table' | 'table_control';
  data: { tableId: number };
}

export interface WsUnsubscribeMessage {
  type: 'unsubscribe';
  topic: 'table' | 'table_control';
  data: { tableId: number };
}

export interface WsPingMessage {
  type: 'ping';
}

export interface WsPlaceBetMessage {
  type: 'place_bet';
  data: PlaceBetDto[];
}

// ─── Admin Action Messages (Client → Server) ────────────────────────────────

export interface WsAdminCreateRoundMessage {
  type: 'admin_create_round';
  data: { tableId: number; gameTypeCode: string };
}

export interface WsAdminStartBettingMessage {
  type: 'admin_start_betting';
  data: { id: number; duration?: number };
}

export interface WsAdminStopBettingMessage {
  type: 'admin_stop_betting';
  data: { id: number };
}

export interface WsAdminStopBettingSoonMessage {
  type: 'admin_stop_betting_soon';
  data: { id: number };
}

export interface WsAdminExtendBettingTimeMessage {
  type: 'admin_extend_betting_time';
  data: { id: number; duration: number };
}

export interface WsAdminPauseRoundMessage {
  type: 'admin_pause_round';
  data: { id: number };
}

export interface WsAdminResumeRoundMessage {
  type: 'admin_resume_round';
  data: { id: number };
}

export interface WsAdminSetCockfightResultMessage {
  type: 'admin_set_cockfight_result';
  data: { roundId: number; winner: string };
}

export interface WsAdminSetSicboResultMessage {
  type: 'admin_set_sicbo_result';
  data: { roundId: number; dice1: number; dice2: number; dice3: number };
}

export interface WsAdminCancelRoundMessage {
  type: 'admin_cancel_round';
  data: { id: number; reason?: string };
}

export interface WsAdminUpdateRoundBetOptionsMessage {
  type: 'admin_update_round_bet_options';
  data: { roundId: number; updates: Array<{ betOptionId: number; odds: number }> };
}

export type WsClientMessage =
  | WsLoginMessage
  | WsAdminLoginMessage
  | WsSubscribeMessage
  | WsUnsubscribeMessage
  | WsPingMessage
  | WsPlaceBetMessage
  | WsAdminCreateRoundMessage
  | WsAdminStartBettingMessage
  | WsAdminStopBettingMessage
  | WsAdminStopBettingSoonMessage
  | WsAdminExtendBettingTimeMessage
  | WsAdminPauseRoundMessage
  | WsAdminResumeRoundMessage
  | WsAdminSetCockfightResultMessage
  | WsAdminSetSicboResultMessage
  | WsAdminCancelRoundMessage
  | WsAdminUpdateRoundBetOptionsMessage;

// ─── Server → Client Messages ────────────────────────────────────────────────

export interface WsConnectedPayload {
  clientId: string;
  lang: string;
  message: string;
}

export interface WsLoginSuccessPayload {
  userId: number;
  username: string;
  balance: number;
  frozenBalance: number;
}

export interface WsAdminLoginSuccessPayload {
  userId: number;
  username: string;
}

export interface WsSubscribedPayload {
  tableInfo: Table & { liveRooms?: LiveRoom[]; betOptions?: BetOption[] };
  currentRound: GameRound | null;
  userBets: UserBet[];
  balance: number;
}

export interface WsErrorPayload {
  code: WsErrorCode | string;
  message: string;
  requestType?: string;
}

export interface WsBalanceUpdatedPayload {
  balance: number;
}

export interface WsTableBetUpdatePayload {
  roundId: number;
  totalBetAmount: number;
}

export interface WsBettingCountdownPayload {
  roundId: number;
  duration: number;
}

export interface WsStopBettingSoonPayload {
  roundId: number;
}

export interface WsExtendBettingTimePayload {
  roundId: number;
  duration: number;
}

export interface WsMessage {
  type: string;
  [key: string]: unknown;
}

export interface WsServerMessage {
  type: string;
  topic?: string;
  subscriptionId?: string;
  data?: unknown;
}

// ─── Server → Client Message Type Map ────────────────────────────────────────

export type WsServerMessageType =
  | 'connected'
  | 'login_success'
  | 'admin_login_success'
  | 'subscribed'
  | 'unsubscribed'
  | 'pong'
  | 'error'
  | 'round_created'
  | 'betting_started'
  | 'betting_stopped'
  | 'betting_countdown'
  | 'stop_betting_soon'
  | 'extend_betting_time'
  | 'game_result'
  | 'round_pause'
  | 'round_cancelled'
  | 'bet_placed'
  | 'balance_updated'
  | 'table_bet_update'
  | `admin_${string}_success`;
