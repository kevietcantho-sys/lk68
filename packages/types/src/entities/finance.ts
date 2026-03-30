import {
  DepositOrderStatus,
  WithdrawOrderStatus,
  AdminWalletAdjustmentType,
  TransactionType,
  TransactionStatus,
} from '../enums';

// ─── DepositOrder ────────────────────────────────────────────────────────────

export interface DepositOrder {
  id: number;
  user_id: number;
  order_no: string;
  out_order_no: string | null;
  amount: number;
  pay_amount: number;
  pay_currency: string;
  pay_url: string | null;
  payment_gateway_id: number | null;
  bank_code: string;
  status: DepositOrderStatus;
  paid_at: string | null;
  expired_at: string | null;
  remark: string | null;
  created_at: string;
  updated_at: string;
}

// ─── WithdrawOrder ───────────────────────────────────────────────────────────

export interface WithdrawOrder {
  id: number;
  user_id: number;
  order_no: string;
  out_order_no: string | null;
  amount: number;
  pay_amount: number;
  pay_currency: string;
  payment_gateway_id: number | null;
  bank_account_id: number | null;
  status: WithdrawOrderStatus;
  requested_at: string;
  processed_at: string | null;
  error_msg: string | null;
  remark: string | null;
  is_deleted: number;
  created_at: string;
  updated_at: string;
}

// ─── PaymentGateway ──────────────────────────────────────────────────────────

export interface PaymentGateway {
  id: number;
  type: string;
  name: string;
  payment_code: string | null;
  payout_code: string | null;
  channel_code: string | null;
  min_deposit: number;
  max_deposit: number;
  min_withdraw: number;
  max_withdraw: number;
  transaction_fee: number;
  deposit_banks: unknown;
  withdraw_banks: unknown;
  status: number;
  created_at: string;
  updated_at: string;
}

// ─── AdminWalletAdjustment ──────────────────────────────────────────────────

export interface AdminWalletAdjustment {
  id: number;
  user_id: number;
  admin_id: number;
  type: AdminWalletAdjustmentType;
  amount: number;
  before_balance: number;
  after_balance: number;
  wallet_log_id: number | null;
  remark: string | null;
  created_at: string;
}

// ─── Transaction ─────────────────────────────────────────────────────────────

export interface Transaction {
  id: number;
  user_id: number;
  type: TransactionType;
  amount: number;
  fee: number;
  actual_amount: number;
  method: string;
  status: TransactionStatus;
  order_no: string;
  third_party_no: string | null;
  remark: string | null;
  processed_at: string | null;
  created_at: string;
  updated_at: string;
}
