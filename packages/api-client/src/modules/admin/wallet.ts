import type { AxiosInstance } from 'axios';

export const createAdminWalletApi = (http: AxiosInstance) => ({
  getStatistics: () => http.get('/api/admin/wallet/statistics'),

  getList: (params: {
    page?: number;
    limit?: number;
    user_id?: number;
    username?: string;
    phone?: string;
  }) => http.get('/api/admin/wallet/list', { params }),

  getLogs: (params: {
    user_id: number;
    page?: number;
    limit?: number;
    type?: string;
    start_date?: string;
    end_date?: string;
  }) => http.get('/api/admin/wallet/logs', { params }),

  getDepositOrders: (params: {
    page?: number;
    limit?: number;
    order_no?: string;
    user_id?: number;
    status?: string;
    payment_gateway_id?: number;
    start_date?: string;
    end_date?: string;
  }) => http.get('/api/admin/wallet/deposit-orders', { params }),

  updateDepositRemark: (data: { id: number; remark: string }) =>
    http.post('/api/admin/wallet/deposit-orders/update-remark', data),

  getWithdrawOrders: (params: {
    page?: number;
    limit?: number;
    order_no?: string;
    user_id?: number;
    status?: string;
    payment_gateway_id?: number;
    start_date?: string;
    end_date?: string;
  }) => http.get('/api/admin/wallet/withdraw-orders', { params }),

  reviewWithdrawOrder: (data: {
    order_no: string;
    action: 'pass' | 'canceled';
    remark?: string;
  }) => http.post('/api/admin/wallet/withdraw-orders/review', data),

  searchUserForTopup: (params: {
    user_id?: number;
    username?: string;
    phone?: string;
  }) => http.get('/api/admin/wallet/admin-topup/user', { params }),

  adminTopup: (data: {
    user_id: number;
    type: 'deposit' | 'increase' | 'deduct';
    amount: number;
    remark?: string;
  }) => http.post('/api/admin/wallet/admin-topup', data),

  getTopupLogs: (params: {
    page?: number;
    limit?: number;
    user_id?: number;
    admin_username?: string;
    type?: string;
    start_date?: string;
    end_date?: string;
  }) => http.get('/api/admin/wallet/admin-topup/logs', { params }),
});
