// ─── Admin ───────────────────────────────────────────────────────────────────

export interface Admin {
  id: number;
  username: string;
  referral: string;
  table_id: number | null;
  allow_change_odds_trigger: number;
  created_at: string;
  updated_at: string;
  admin_permission?: AdminPermission[];
  admin_role?: AdminRole[];
}

// ─── AdminRole ───────────────────────────────────────────────────────────────

export interface AdminRole {
  id: number;
  admin_id: number;
  role_id: number;
}

// ─── AdminPermission ─────────────────────────────────────────────────────────

export interface AdminPermission {
  id: number;
  admin_id: number;
  menu_id: number;
}

// ─── AdminLog ────────────────────────────────────────────────────────────────

export interface AdminLog {
  id: number;
  title: string;
  admin_id: string;
  admin_username: string;
  request_url: string;
  request_method: string;
  request_data: string;
  ip: string;
  created_at: string;
  updated_at: string;
}

// ─── Role ────────────────────────────────────────────────────────────────────

export interface Role {
  id: number;
  name: string;
  created_at: string;
  updated_at: string;
  role_permission?: RolePermission[];
}

// ─── RolePermission ──────────────────────────────────────────────────────────

export interface RolePermission {
  id: number;
  role_id: number;
  menu_id: number;
}

// ─── Menu ────────────────────────────────────────────────────────────────────

export interface Menu {
  id: number;
  name: string;
  route: string;
  created_at: string;
  updated_at: string;
}
