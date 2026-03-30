// ─── Role ────────────────────────────────────────────────────────────────────

export enum RoleType {
  USER = 'USER',
  ADMIN = 'ADMIN',
}

// ─── Game ────────────────────────────────────────────────────────────────────

export enum GameTypeCode {
  COCKFIGHT = 'cockfight',
  SICBO = 'sicbo',
}

export enum GameRoundStatus {
  WAITING = 'waiting',
  BETTING = 'betting',
  RUNNING = 'running',
  FINISHED = 'finished',
  CANCELLED = 'cancelled',
}

export enum BetStatus {
  PENDING = 'pending',
  WIN = 'win',
  LOSE = 'lose',
  CANCELLED = 'cancelled',
  REFUND = 'refund',
}

export enum CockfightWinner {
  MERON = 'meron',
  WALA = 'wala',
  BDD = 'bdd',
}

// ─── Finance ─────────────────────────────────────────────────────────────────

export enum DepositOrderStatus {
  PENDING = 'pending',
  SUCCESS = 'success',
  FAILED = 'failed',
  EXPIRED = 'expired',
}

export enum WithdrawOrderStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  SUBMITTED = 'submitted',
  SUCCESS = 'success',
  FAILED = 'failed',
  CANCELED = 'canceled',
}

export enum WalletLogType {
  DEPOSIT = 'deposit',
  WITHDRAW = 'withdraw',
  BET = 'bet',
  WIN = 'win',
  REFUND = 'refund',
  BONUS = 'bonus',
  PENALTY = 'penalty',
}

export enum AdminWalletAdjustmentType {
  DEPOSIT = 'deposit',
  INCREASE = 'increase',
  DEDUCT = 'deduct',
}

export enum TransactionType {
  DEPOSIT = 'deposit',
  WITHDRAW = 'withdraw',
}

export enum TransactionStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled',
}

// ─── Content ─────────────────────────────────────────────────────────────────

/** 0=general, 1=urgent, 2=maintenance, 3=promotion */
export enum AnnouncementType {
  GENERAL = 0,
  URGENT = 1,
  MAINTENANCE = 2,
  PROMOTION = 3,
}

// ─── Auth / Password ─────────────────────────────────────────────────────────

export enum PasswordChangeTrigger {
  USER = 'user',
  ADMIN = 'admin',
  SYSTEM = 'system',
}

export enum LoginStatus {
  SUCCESS = 'success',
  FAILED = 'failed',
}

export type BannerLinkType = 'external' | 'app';

export enum RoundResultAdjustmentStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
}
