import type { AxiosInstance } from 'axios';

export const createAdminAuthApi = (http: AxiosInstance) => ({
  login: (data: { username: string; password: string }) =>
    http.post('/api/admin/auth/login', data),
});
