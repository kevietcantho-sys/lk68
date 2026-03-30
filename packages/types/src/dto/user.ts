// ─── ChangePassword ──────────────────────────────────────────────────────────

export interface ChangePasswordDto {
  old_password: string;
  new_password: string;
}

// ─── ChangeTransactionPassword ───────────────────────────────────────────────

export interface ChangeTransactionPasswordDto {
  old_password?: string;
  new_password: string;
}

// ─── UpdateProfile ───────────────────────────────────────────────────────────

export interface UpdateProfileDto {
  avatar: string;
  nickname: string;
}
