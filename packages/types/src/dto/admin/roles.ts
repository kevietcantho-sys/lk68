export interface AdminRoleSaveDto {
  id: number | null;
  name: string;
  menu_ids: number[];
}

export interface AdminSaveDto {
  id?: number;
  username: string;
  password?: string;
  menu_ids: number[];
  role_ids: number[];
  table_id?: number | null;
  allow_change_odds_trigger?: boolean;
}
