import type { AxiosInstance } from 'axios';

export const createAdminBannerApi = (http: AxiosInstance) => ({
  getList: (params: {
    page?: number;
    limit?: number;
    status?: number;
    type?: string;
    keyword?: string;
  }) => http.get('/api/admin/banner/list', { params }),

  getDetail: (id: number) =>
    http.get('/api/admin/banner/detail', { params: { id } }),

  create: (data: {
    title: string;
    image: string;
    type?: string;
    link?: string;
    status: number;
  }) => http.post('/api/admin/banner/create', data),

  update: (data: {
    id: number;
    title: string;
    image: string;
    type?: string;
    link?: string;
    status: number;
  }) => http.post('/api/admin/banner/update', data),

  remove: (id: number) => http.post('/api/admin/banner/delete', { id }),
});
