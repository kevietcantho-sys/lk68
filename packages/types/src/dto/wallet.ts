// ─── CreateDepositOrder ──────────────────────────────────────────────────────

export interface CreateDepositOrderDto {
  payment_gateway_id: number;
  bank_code?: string;
  amount: number;
  return_url: string;
}

// ─── CreateWithdrawOrder ─────────────────────────────────────────────────────

export interface CreateWithdrawOrderDto {
  amount: number;
  bank_account_id: number;
  otp: string;
}

// ─── SaveBankAccount ─────────────────────────────────────────────────────────

export interface SaveBankAccountDto {
  bank_name: string;
  bank_code?: string;
  account_name: string;
  account_number: string;
  ifsc_code?: string;
  branch_name?: string;
  payment_gateway_id?: number;
  is_default?: number;
}
