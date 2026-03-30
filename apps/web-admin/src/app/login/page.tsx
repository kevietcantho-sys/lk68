'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTranslations } from 'next-intl';
import { Loader2, Lock, User } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuthContext } from '@lk68/ui';
import { authApi, adminApi } from '@/lib/api';
import { useAdminStore } from '@/stores/admin';

const loginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(6),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const t = useTranslations('login');
  const router = useRouter();
  const { login, setUser } = useAuthContext();
  const setAdminInfo = useAdminStore((s) => s.setAdminInfo);
  const [loading, setLoading] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  const onSubmit = async (data: LoginForm) => {
    setLoading(true);
    try {
      const res = await authApi.login(data) as unknown as { token: string };
      login(res.token, rememberMe);

      const info = await adminApi.getInfo() as unknown as {
        user: Parameters<typeof setUser>[0];
        permissions: string[];
      };
      setUser(info.user);
      setAdminInfo(info.user as Parameters<typeof setAdminInfo>[0], info.permissions);

      toast.success(t('loginButton') + ' OK');
      router.push('/');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Login failed';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/30">
      <div className="w-full max-w-sm rounded-xl border border-border bg-white p-8 shadow-sm">
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-semibold text-foreground">LK68 Admin</h1>
          <p className="mt-1 text-sm text-muted-foreground">{t('title')}</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">
              {t('username')}
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                {...register('username')}
                className="h-10 w-full rounded-md border border-input bg-background pl-10 pr-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                placeholder={t('username')}
                autoComplete="username"
              />
            </div>
            {errors.username && (
              <p className="mt-1 text-xs text-destructive">{t('usernameRequired')}</p>
            )}
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-foreground">
              {t('password')}
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                {...register('password')}
                type="password"
                className="h-10 w-full rounded-md border border-input bg-background pl-10 pr-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                placeholder={t('password')}
                autoComplete="current-password"
              />
            </div>
            {errors.password && (
              <p className="mt-1 text-xs text-destructive">{t('passwordMinLength')}</p>
            )}
          </div>

          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-input accent-primary"
            />
            {t('keepLogin')}
          </label>

          <button
            type="submit"
            disabled={loading}
            className="inline-flex h-10 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:pointer-events-none disabled:opacity-50"
          >
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {t('loginButton')}
          </button>
        </form>
      </div>
    </div>
  );
}
