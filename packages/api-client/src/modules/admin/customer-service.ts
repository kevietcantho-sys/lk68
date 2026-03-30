import type { AxiosInstance } from 'axios';

export const createAdminCustomerServiceApi = (http: AxiosInstance) => ({
  getList: (params: { page?: number; limit?: number }) =>
    http.get('/api/admin/customer-service/list', { params }),

  getDetail: (id: number) =>
    http.get('/api/admin/customer-service/detail', { params: { id } }),

  create: (data: {
    type: string;
    name: string;
    link: string;
    remark?: string;
  }) => http.post('/api/admin/customer-service/create', data),

  update: (data: {
    id: number;
    type: string;
    name: string;
    link: string;
    remark?: string;
  }) => http.post('/api/admin/customer-service/update', data),

  remove: (id: number) =>
    http.post('/api/admin/customer-service/delete', { id }),
});
