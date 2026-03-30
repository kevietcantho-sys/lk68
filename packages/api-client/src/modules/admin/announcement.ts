import type { AxiosInstance } from 'axios';

export const createAdminAnnouncementApi = (http: AxiosInstance) => ({
  getList: (params: {
    page?: number;
    limit?: number;
    status?: number;
    type?: number;
  }) => http.get('/api/admin/announcement/list', { params }),

  getDetail: (id: number) =>
    http.get('/api/admin/announcement/detail', { params: { id } }),

  save: (data: {
    id?: number;
    status: number;
    priority: number;
    type: number;
    publish_time?: string | null;
    translations: Array<{ language: string; title: string; content: string }>;
  }) => http.post('/api/admin/announcement/save', data),

  remove: (id: number) =>
    http.post('/api/admin/announcement/delete', { id }),
});
