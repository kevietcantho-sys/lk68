import type { AxiosInstance } from 'axios';

export const createAdminRoleApi = (http: AxiosInstance) => ({
  getAll: () => http.get('/api/admin/role/all'),

  getList: (params: { page?: number; limit?: number }) =>
    http.get('/api/admin/role/list', { params }),

  save: (data: { id: number | string; name: string; menu_ids: number[] }) =>
    http.post('/api/admin/role/save', data),

  remove: (id: number) => http.post('/api/admin/role/delete', { id }),
});
