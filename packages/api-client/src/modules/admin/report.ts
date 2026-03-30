import type { AxiosInstance } from 'axios';

type DateRange = { start_date?: string; end_date?: string };

export const createAdminReportApi = (http: AxiosInstance) => ({
  getNewUsers: (params: DateRange) =>
    http.get('/api/admin/report/new-users', { params }),

  getDeposits: (params: DateRange) =>
    http.get('/api/admin/report/deposits', { params }),

  getWithdrawals: (params: DateRange) =>
    http.get('/api/admin/report/withdrawals', { params }),

  getBets: (params: DateRange) =>
    http.get('/api/admin/report/bets', { params }),

  getPlatformPnl: (params: DateRange) =>
    http.get('/api/admin/report/platform-pnl', { params }),
});
