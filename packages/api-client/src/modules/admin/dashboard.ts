import type { AxiosInstance } from 'axios';

export const createAdminDashboardApi = (http: AxiosInstance) => ({
  getOverview: () => http.get('/api/admin/dashboard/overview'),

  getPnlTrend: (days?: number) =>
    http.get('/api/admin/dashboard/pnl-trend', { params: { days } }),

  getOnlineUsersTrend: (params?: { hours?: number; days?: number }) =>
    http.get('/api/admin/dashboard/online-users/trend', { params }),
});
