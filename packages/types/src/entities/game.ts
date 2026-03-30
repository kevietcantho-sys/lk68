import {
  GameRoundStatus,
  CockfightWinner,
  RoundResultAdjustmentStatus,
} from '../enums';

// ─── GameType ────────────────────────────────────────────────────────────────

export interface GameType {
  id: number;
  name: string;
  code: string;
  description: string | null;
  icon: string | null;
  status: number;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

// ─── GameRound ───────────────────────────────────────────────────────────────

export interface GameRound {
  id: number;
  round_number: string;
  table_id: number;
  host_id: number | null;
  dealer_id: number | null;
  game_type_code: string;
  status: GameRoundStatus;
  is_paused: number;
  bet_start_time: string | null;
  bet_end_time: string | null;
  game_start_time: string | null;
  game_end_time: string | null;
  finish_time: string | null;
  is_settled: number;
  is_refunded: number;
  is_deleted: number;
  settle_time: string | null;
  refund_time: string | null;
  result_data: unknown;
  video_url: string | null;
  total_bet_amount: number;
  total_win_amount: number;
  total_loss_amount: number;
  created_at: string;
  updated_at: string;
  /** Populated by relations */
  cockfightResult?: CockfightResult;
  sicboResult?: SicboResult;
  roundBetOptions?: RoundBetOption[];
  betOptions?: BetOption[];
}

// ─── Table ───────────────────────────────────────────────────────────────────

export interface Table {
  id: number;
  name: string;
  game_type_code: string;
  started_at: string | null;
  ended_at: string | null;
  min_bet: number;
  max_bet: number;
  odds_trigger_diff: number;
  auto_adjust_odds: number;
  status: number;
  online_status: number;
  is_deleted: number;
  api_key: string | null;
  created_at: string;
  updated_at: string;
  /** Populated by relations */
  gameType?: GameType;
  betOptions?: BetOption[];
  tableBetOptions?: TableBetOption[];
  liveRooms?: import('./system').LiveRoom[];
}

// ─── BetOption ───────────────────────────────────────────────────────────────

export interface BetOption {
  id: number;
  game_type_code: string;
  bet_type: string;
  bet_value: string;
  name: string;
  odds: number;
  description: string | null;
  sort_order: number;
  status: number;
  created_at: string;
  updated_at: string;
}

// ─── TableBetOption ──────────────────────────────────────────────────────────

export interface TableBetOption {
  id: number;
  table_id: number;
  bet_option_id: number;
  odds: number;
  created_at: string;
  updated_at: string;
  betOption?: BetOption;
}

// ─── RoundBetOption ──────────────────────────────────────────────────────────

export interface RoundBetOption {
  id: number;
  round_id: number;
  bet_option_id: number;
  odds: number;
  created_at: string;
  updated_at: string;
  betOption?: BetOption;
}

// ─── CockfightResult ────────────────────────────────────────────────────────

export interface CockfightResult {
  id: number;
  round_id: number;
  winner: CockfightWinner | null;
  created_at: string;
  updated_at: string;
}

// ─── SicboResult ─────────────────────────────────────────────────────────────

export interface SicboResult {
  id: number;
  round_id: number;
  dice1: number;
  dice2: number;
  dice3: number;
  total_points: number;
  is_small: number;
  is_odd: number;
  is_triple: number;
  triple_number: number | null;
  created_at: string;
  updated_at: string;
}

// ─── RoundResultAdjustment ──────────────────────────────────────────────────

export interface RoundResultAdjustment {
  id: number;
  round_id: number;
  game_type_code: string;
  old_result: string | null;
  new_result: string | null;
  status: RoundResultAdjustmentStatus;
  processed_at: string | null;
  admin_id: number | null;
  admin_username: string | null;
  created_at: string;
  updated_at: string;
}
