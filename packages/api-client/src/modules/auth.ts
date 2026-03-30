import type { AxiosInstance } from 'axios';
import type { LoginDto, RegisterDto, ResetPasswordDto, SendOtpDto } from '@lk68/types';

export const createAuthApi = (http: AxiosInstance) => ({
  login: (data: LoginDto) => http.post('/api/auth/login', data),

  register: (data: RegisterDto) => http.post('/api/auth/register', data),

  resetPassword: (data: ResetPasswordDto) =>
    http.post('/api/auth/reset-password', data),

  sendOtp: (data: SendOtpDto) => http.post('/api/otp/send', data),
});
