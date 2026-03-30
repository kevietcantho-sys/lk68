export interface AdminLoginDto {
  username: string;
  password: string;
}

export interface AdminChangePasswordDto {
  password_old: string;
  password_new: string;
  password_new_confirm: string;
}
