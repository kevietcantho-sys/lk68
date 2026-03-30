// ─── Login ───────────────────────────────────────────────────────────────────

export interface LoginDto {
  type?: 'username' | 'phone';
  account: string;
  password?: string;
  country_code?: string;
  otp?: string;
}

// ─── Register ────────────────────────────────────────────────────────────────

export interface RegisterDto {
  username: string;
  phone: string;
  country_code?: string;
  realname: string;
  password: string;
  referral?: string;
}

// ─── ResetPassword ───────────────────────────────────────────────────────────

export interface ResetPasswordDto {
  phone: string;
  country_code?: string;
  password: string;
  otp: string;
}

// ─── SendOtp ─────────────────────────────────────────────────────────────────

export interface SendOtpDto {
  type: 'login' | 'register' | 'reset_password' | 'withdraw';
  phone?: string;
  country_code?: string;
}
