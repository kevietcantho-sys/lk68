import type { AxiosInstance } from 'axios';

export const createAdminGameApi = (http: AxiosInstance) => ({
  // ---- Tables ----
  getTables: (params?: { gameType?: string; status?: number; name?: string }) =>
    http.get('/api/admin/game/tables', { params }),

  getTableDetail: (id: number) =>
    http.get('/api/admin/game/tables/detail', { params: { id } }),

  getTableApiKey: (id: number) =>
    http.get('/api/admin/game/tables/api-key', { params: { id } }),

  resetTableApiKey: (id: number) =>
    http.post('/api/admin/game/tables/reset-api-key', { id }),

  createTable: (data: {
    name: string;
    gameType: string;
    minBet?: number;
    maxBet?: number;
    status?: number;
    isLive?: number;
    oddsTriggerDiff?: number;
    autoAdjustOdds?: number;
  }) => http.post('/api/admin/game/tables/create', data),

  updateTable: (data: {
    id: number;
    name?: string;
    minBet?: number;
    maxBet?: number;
    oddsTriggerDiff?: number;
    autoAdjustOdds?: number;
  }) => http.post('/api/admin/game/tables/update', data),

  updateTableStatus: (data: {
    id: number;
    online_status?: number;
    status?: number;
  }) => http.post('/api/admin/game/tables/update-status', data),

  deleteTable: (id: number) =>
    http.post('/api/admin/game/tables/delete', { id }),

  updateTableBetOptions: (data: {
    id: number;
    betOptions: Array<{ betOptionId?: number; bet_option_id?: number; odds?: number }>;
  }) => http.post('/api/admin/game/tables/update-bet-options', data),

  // ---- Rounds ----
  getRounds: (params: {
    tableId?: number;
    status?: string;
    page?: number;
    limit?: number;
  }) => http.get('/api/admin/game/rounds', { params }),

  getRoundDetail: (id: number) =>
    http.get('/api/admin/game/rounds/detail', { params: { id } }),

  createRound: (data: {
    tableId: number;
    hostId?: number;
    dealerId?: number;
    gameTypeCode?: string;
  }) => http.post('/api/admin/game/rounds/create', data),

  setRoundVideoUrl: (data: { id: number; videoUrl: string | null }) =>
    http.post('/api/admin/game/rounds/video-url', data),

  // ---- Round actions ----
  startBetting: (data: { id: number; duration?: number }) =>
    http.post('/api/admin/game/rounds/start-betting', data),

  stopBettingSoon: (data: { id: number }) =>
    http.post('/api/admin/game/rounds/stop-betting-soon', data),

  stopBetting: (data: { id: number }) =>
    http.post('/api/admin/game/rounds/stop-betting', data),

  pauseRound: (data: { id: number }) =>
    http.post('/api/admin/game/rounds/pause', data),

  resumeRound: (data: { id: number }) =>
    http.post('/api/admin/game/rounds/resume', data),

  setCockfightResult: (data: { roundId: number; winner: string }) =>
    http.post('/api/admin/game/rounds/cockfight-result', data),

  setSicboResult: (data: {
    roundId: number;
    dice1: number;
    dice2: number;
    dice3: number;
  }) => http.post('/api/admin/game/rounds/sicbo-result', data),

  cancelRound: (data: { id: number; reason?: string }) =>
    http.post('/api/admin/game/rounds/cancel', data),

  deleteRound: (data: { id: number }) =>
    http.post('/api/admin/game/rounds/delete', data),

  forceRoundStatus: (data: { id: number; status: string }) =>
    http.post('/api/admin/game/rounds/force-status', data),

  getRoundBetStats: (id: number) =>
    http.get('/api/admin/game/rounds/bet-stats', { params: { id } }),

  getRoundBetUsers: (id: number) =>
    http.get('/api/admin/game/rounds/bet-users', { params: { id } }),

  // ---- Bet options ----
  getBetOptions: (params?: { gameType?: string }) =>
    http.get('/api/admin/game/bet-options', { params }),

  updateBetOptionOdds: (data: { id: number; odds: number }) =>
    http.post('/api/admin/game/bet-options/update-odds', data),

  updateBetOptionStatus: (data: { id: number; status: number }) =>
    http.post('/api/admin/game/bet-options/update-status', data),

  // ---- User bets ----
  getUserBets: (params: {
    userId?: number;
    tableName?: string;
    roundNumber?: string;
    roundId?: number;
    status?: string;
    page?: number;
    limit?: number;
  }) => http.get('/api/admin/game/user-bets', { params }),

  // ---- Result adjustments ----
  getResultAdjustments: (params: {
    page?: number;
    limit?: number;
    tableId?: number;
    roundNumber?: string;
    status?: string;
  }) => http.get('/api/admin/game/result-adjustments', { params }),

  // Note: createResultAdjustment not found in controller — placeholder
  // Dice recognition logs not found in controller — placeholder
  getDiceRecognitionLogs: (params: { page?: number; limit?: number }) =>
    http.get('/api/admin/game/dice-recognition-logs', { params }),
});
