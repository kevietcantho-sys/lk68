export interface AdminUserListParams {
  page?: number;
  limit?: number;
  username?: string;
  phone?: string;
  realname?: string;
  invitation_code?: string;
}

export interface AdminUserUpdateDto {
  id: number;
  username?: string;
  realname?: string;
  phone?: string;
  country_code?: string;
  password?: string;
}

export interface AdminUserStatusDto {
  id: number;
  is_active: 0 | 1;
}

export interface AdminUserDetailWalletLogsParams {
  user_id: number;
  page?: number;
  limit?: number;
  type?: string;
  start_date?: string;
  end_date?: string;
}

export interface AdminUserBetHistoryParams {
  user_id: number;
  page?: number;
  limit?: number;
  status?: string;
  game_type_code?: string;
  start_date?: string;
  end_date?: string;
}

export interface AdminLoginLogsParams {
  page?: number;
  limit?: number;
  user_id?: number;
  account?: string;
  status?: string;
  ip_address?: string;
}
