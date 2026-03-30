import type { AxiosInstance } from 'axios';

export const createAdminTermsApi = (http: AxiosInstance) => ({
  getList: (params: {
    page?: number;
    limit?: number;
    status?: number;
    keyword?: string;
  }) => http.get('/api/admin/terms/list', { params }),

  getDetail: (id: number) =>
    http.get('/api/admin/terms/detail', { params: { id } }),

  save: (data: {
    id?: number;
    status: number;
    priority: number;
    version?: string;
    translations: Array<{ language: string; title: string; content: string }>;
  }) => http.post('/api/admin/terms/save', data),

  remove: (id: number) => http.post('/api/admin/terms/delete', { id }),
});
