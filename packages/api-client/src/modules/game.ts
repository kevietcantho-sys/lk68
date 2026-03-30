import type { AxiosInstance } from 'axios';

export const createGameApi = (http: AxiosInstance) => ({
  getTables: (params?: { type?: string }) =>
    http.get('/api/game/tables', { params }),

  getPastRounds: (params: {
    tableId?: number;
    limit?: number;
    page?: number;
  }) => http.get('/api/game/rounds/past', { params }),

  getUserBets: (params: {
    table_id?: number;
    page?: number;
    limit?: number;
    game_type_code?: string;
    time_range?: string;
    status?: string;
    table_ids?: string;
  }) => http.get('/api/game/user-bets', { params }),
});
