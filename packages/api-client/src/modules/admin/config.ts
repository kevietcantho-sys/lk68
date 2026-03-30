import type { AxiosInstance } from 'axios';

export const createAdminConfigApi = (http: AxiosInstance) => ({
  getList: (params: { page?: number; limit?: number; keyword?: string }) =>
    http.get('/api/admin/keyValue/list', { params }),

  save: (data: { id: number; value: string; remark: string }) =>
    http.post('/api/admin/keyValue/save', data),
});
