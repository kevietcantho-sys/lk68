import { AdminWalletAdjustmentType } from '../../enums';

export interface AdminWalletListParams {
  page?: number;
  limit?: number;
  user_id?: number;
  username?: string;
  phone?: string;
}

export interface AdminDepositOrderListParams {
  page?: number;
  limit?: number;
  order_no?: string;
  user_id?: number;
  status?: string;
  payment_gateway_id?: number;
  start_date?: string;
  end_date?: string;
}

export interface AdminUpdateDepositRemarkDto {
  id: number;
  remark: string;
}

export interface AdminTopupUserSearchParams {
  user_id?: number;
  username?: string;
  phone?: string;
}

export interface AdminManualTopupDto {
  user_id: number;
  type: AdminWalletAdjustmentType;
  amount: number;
  remark?: string;
}

export interface AdminTopupLogsParams {
  page?: number;
  limit?: number;
  user_id?: number;
  admin_username?: string;
  type?: string;
  start_date?: string;
  end_date?: string;
}

export interface AdminWithdrawOrderListParams {
  page?: number;
  limit?: number;
  order_no?: string;
  user_id?: number;
  status?: string;
  payment_gateway_id?: number;
  start_date?: string;
  end_date?: string;
}

export interface AdminReviewWithdrawDto {
  order_no: string;
  action: 'pass' | 'canceled';
  remark?: string;
}
