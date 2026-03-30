import type { AxiosInstance } from 'axios';

export const createAdminLogApi = (http: AxiosInstance) => ({
  getList: (params: {
    page?: number;
    limit?: number;
    title?: string;
    admin_username?: string;
    request_method?: string;
    request_url?: string;
    start_date?: string;
    end_date?: string;
  }) => http.get('/api/admin/admin-log/list', { params }),
});
