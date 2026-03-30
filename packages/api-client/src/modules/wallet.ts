import type { AxiosInstance } from 'axios';

export const createWalletApi = (http: AxiosInstance) => ({
  getInfo: () => http.get('/api/wallet/info'),

  getLogs: (params: { page?: number; limit?: number }) =>
    http.get('/api/wallet/logs', { params }),

  getPaymentGateways: () => http.get('/api/wallet/payment-gateway'),

  createDepositOrder: (data: {
    payment_gateway_id: number;
    bank_code?: string;
    amount: number;
    return_url: string;
  }) => http.post('/api/wallet/create-deposit-order', data),

  getDepositOrders: (params: { page?: number; limit?: number }) =>
    http.get('/api/wallet/deposit-orders', { params }),

  getDepositOrderDetail: (orderNo: string) =>
    http.get('/api/wallet/deposit-order-detail', { params: { order_no: orderNo } }),

  getBankAccounts: (params?: { payment_gateway_id?: number }) =>
    http.get('/api/wallet/bank-accounts', { params }),

  saveBankAccount: (data: {
    bank_name: string;
    bank_code?: string;
    account_name: string;
    account_number: string;
    ifsc_code?: string;
    branch_name?: string;
    payment_gateway_id?: number;
    is_default?: number;
  }) => http.post('/api/wallet/save-bank-account', data),

  deleteBankAccount: (id: number) =>
    http.post('/api/wallet/delete-bank-account', { id }),

  createWithdrawOrder: (data: {
    amount: number;
    bank_account_id: number;
    otp: string;
  }) => http.post('/api/wallet/create-withdraw-order', data),

  getWithdrawOrders: (params: { page?: number; limit?: number }) =>
    http.get('/api/wallet/withdraw-orders', { params }),
});
