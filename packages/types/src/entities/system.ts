// ─── LiveRoom ────────────────────────────────────────────────────────────────

export interface LiveRoom {
  id: number;
  table_id: number;
  name: string;
  push_url: string;
  pull_url: string;
  type: string;
  status: number;
  created_at: string;
  updated_at: string;
  /** Populated at runtime by the backend */
  tc_live_license_url?: string;
}

// ─── OnlineUserStat ──────────────────────────────────────────────────────────

export interface OnlineUserStat {
  id: number;
  stat_hour: string;
  max_online_users: number;
  created_at: string;
  updated_at: string;
}
