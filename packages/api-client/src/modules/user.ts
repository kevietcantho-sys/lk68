import type { AxiosInstance } from 'axios';

export const createUserApi = (http: AxiosInstance) => ({
  getInfo: () => http.get('/api/user/info'),

  updateProfile: (data: { avatar: string; nickname: string }) =>
    http.post('/api/user/info-store', data),

  changeLoginPassword: (data: { old_password: string; new_password: string }) =>
    http.post('/api/user/change-login-password', data),

  changeTransactionPassword: (data: {
    old_password?: string;
    new_password: string;
  }) => http.post('/api/user/change-transaction-password', data),

  hasTransactionPassword: () => http.get('/api/user/has-transaction-password'),

  getInvitationLogs: (params: { page: number; limit: number }) =>
    http.get('/api/user/invitation-logs', { params }),
});
