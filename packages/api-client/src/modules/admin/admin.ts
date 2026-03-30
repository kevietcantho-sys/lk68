import type { AxiosInstance } from 'axios';

export const createAdminAdminApi = (http: AxiosInstance) => ({
  getInfo: () => http.get('/api/admin/info'),

  changePassword: (data: {
    password_old: string;
    password_new: string;
    password_new_confirm: string;
  }) => http.post('/api/admin/changePassword', data),

  getList: (params: { page?: number; limit?: number }) =>
    http.get('/api/admin/list', { params }),

  save: (data: {
    id?: number;
    username: string;
    password?: string;
    menu_ids: number[];
    role_ids: number[];
    table_id?: number | null;
    allow_change_odds_trigger?: boolean;
  }) => http.post('/api/admin/save', data),

  remove: (id: number) => http.post('/api/admin/delete', { id }),

  getMenuAll: () => http.get('/api/admin/menu/all'),

  getMenuList: (params: { page?: number; limit?: number }) =>
    http.get('/api/admin/menu/list', { params }),
});
