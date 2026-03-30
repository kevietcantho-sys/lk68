import { BetStatus, LoginStatus, PasswordChangeTrigger, WalletLogType } from '../enums';

// ─── User ────────────────────────────────────────────────────────────────────

export interface User {
  id: number;
  nickname: string;
  username: string;
  email: string;
  phone: string;
  country_code: string;
  realname: string;
  avatar: string;
  gender: number;
  is_active: number;
  last_login_at: string;
  parent_id: number;
  invitation_code: string;
  ip: string;
  country: string;
  city: string;
  is_del: number;
  created_at: string;
  updated_at: string;
}

// ─── UserWallet ──────────────────────────────────────────────────────────────

export interface UserWallet {
  id: number;
  user_id: number;
  balance: number;
  frozen_balance: number;
  created_at: string;
  updated_at: string;
}

// ─── UserWalletLog ───────────────────────────────────────────────────────────

export interface UserWalletLog {
  id: number;
  user_id: number;
  type: WalletLogType;
  amount: number;
  before: number;
  after: number;
  related_id: number | null;
  related_type: string | null;
  description: string | null;
  created_at: string;
}

// ─── UserBankAccount ─────────────────────────────────────────────────────────

export interface UserBankAccount {
  id: number;
  user_id: number;
  payment_gateway_id: number | null;
  bank_name: string;
  bank_code: string | null;
  account_name: string;
  account_number: string;
  ifsc_code: string | null;
  branch_name: string | null;
  is_default: number;
  status: number;
  is_deleted: number;
  created_at: string;
  updated_at: string;
}

// ─── UserBet ─────────────────────────────────────────────────────────────────

export interface UserBet {
  id: number;
  user_id: number;
  table_id: number;
  round_id: number;
  bet_option_id: number;
  bet_amount: number;
  odds: number;
  potential_win: number;
  actual_win: number;
  potential_loss: number;
  actual_loss: number;
  status: BetStatus;
  bet_time: string;
  settle_time: string | null;
  created_at: string;
  updated_at: string;
}

// ─── UserLoginLog ────────────────────────────────────────────────────────────

export interface UserLoginLog {
  id: number;
  user_id: number;
  account: string;
  ip_address: string;
  user_agent: string | null;
  login_time: string;
  status: LoginStatus;
  failure_reason: string | null;
  created_at: string;
}

// ─── UserInvitationLog ──────────────────────────────────────────────────────

export interface UserInvitationLog {
  id: number;
  user_id: number;
  be_invite_user_id: number;
  be_invite_user_is_bind_social_media: number;
  created_at: string;
  updated_at: string;
}

// ─── UserPasswordChangeLog ──────────────────────────────────────────────────

export interface UserPasswordChangeLog {
  id: number;
  user_id: number;
  triggered_by: PasswordChangeTrigger;
  admin_id: number | null;
  ip_address: string | null;
  user_agent: string | null;
  remark: string | null;
  created_at: string;
}

// ─── UserPasswordResetLog ───────────────────────────────────────────────────

export interface UserPasswordResetLog {
  id: number;
  user_id: number;
  triggered_by: PasswordChangeTrigger;
  admin_id: number | null;
  ip_address: string | null;
  user_agent: string | null;
  remark: string | null;
  created_at: string;
}
