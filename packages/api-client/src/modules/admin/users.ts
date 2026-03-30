import type { AxiosInstance } from 'axios';

export const createAdminUsersApi = (http: AxiosInstance) => ({
  getList: (params: {
    page?: number;
    limit?: number;
    username?: string;
    phone?: string;
    realname?: string;
    invitation_code?: string;
  }) => http.get('/api/admin/user/list', { params }),

  getDetail: (userId: number) =>
    http.get('/api/admin/user/detail', { params: { user_id: userId } }),

  getWalletLogs: (params: {
    user_id: number;
    page?: number;
    limit?: number;
    type?: string;
    start_date?: string;
    end_date?: string;
  }) => http.get('/api/admin/user/detail/wallet-logs', { params }),

  getBetHistory: (params: {
    user_id: number;
    page?: number;
    limit?: number;
    status?: string;
    game_type_code?: string;
    start_date?: string;
    end_date?: string;
  }) => http.get('/api/admin/user/detail/bet-history', { params }),

  update: (data: {
    id: number;
    username?: string;
    realname?: string;
    phone?: string;
    country_code?: string;
    password?: string;
  }) => http.post('/api/admin/user/update', data),

  updateStatus: (data: { id: number; is_active: 0 | 1 }) =>
    http.post('/api/admin/user/status', data),

  getLoginLogs: (params: {
    page?: number;
    limit?: number;
    user_id?: number;
    account?: string;
    status?: string;
    ip_address?: string;
  }) => http.get('/api/admin/user/login-logs', { params }),

  getInvitationLogs: (params: {
    page?: number;
    limit?: number;
    user_id?: number;
  }) => http.get('/api/admin/user/invitation-logs', { params }),
});
