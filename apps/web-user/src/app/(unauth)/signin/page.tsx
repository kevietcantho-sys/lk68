'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button, Input, Checkbox } from '@nextui-org/react';
import { Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuthContext } from '@lk68/ui';
import { createHttpClient, createAuthApi, createUserApi } from '@lk68/api-client';

const schema = z.object({
  account: z.string().min(1),
  password: z.string().min(1),
});

type FormData = z.infer<typeof schema>;

export default function SignInPage() {
  const t = useTranslations('auth');
  const router = useRouter();
  const { login, setUser } = useAuthContext();
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const http = createHttpClient();
      const authApi = createAuthApi(http);
      const res = await authApi.login({
        type: 'username',
        account: data.account,
        password: data.password,
      });
      const { token } = res as unknown as { token: string };
      login(token, rememberMe);

      const userApi = createUserApi(http);
      try {
        const userRes = await userApi.getInfo();
        setUser(userRes as unknown as Parameters<typeof setUser>[0]);
      } catch {}

      router.replace('/');
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Login failed';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center px-6 pt-20">
      <h1 className="gradient-text-tr mb-2 text-4xl font-bold font-heading">
        LK68
      </h1>
      <p className="mb-10 text-sm text-gray-400">{t('signin')}</p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex w-full max-w-sm flex-col gap-4"
      >
        <Input
          {...register('account')}
          label={t('username')}
          variant="bordered"
          isInvalid={!!errors.account}
          errorMessage={errors.account && t('usernameRequired')}
          classNames={{
            inputWrapper: 'border-border bg-surface',
            label: 'text-gray-400',
          }}
        />
        <Input
          {...register('password')}
          label={t('password')}
          type={showPassword ? 'text' : 'password'}
          variant="bordered"
          isInvalid={!!errors.password}
          errorMessage={errors.password && t('passwordRequired')}
          endContent={
            <button
              type="button"
              className="text-gray-400"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          }
          classNames={{
            inputWrapper: 'border-border bg-surface',
            label: 'text-gray-400',
          }}
        />

        <div className="flex items-center justify-between">
          <Checkbox
            size="sm"
            isSelected={rememberMe}
            onValueChange={setRememberMe}
            classNames={{ label: 'text-sm text-gray-400' }}
          >
            {t('rememberMe')}
          </Checkbox>
          <Link
            href="/reset-password"
            className="text-sm text-gold hover:underline"
          >
            {t('forgotPassword')}
          </Link>
        </div>

        <Button
          type="submit"
          isLoading={loading}
          className="bg-btn-gradient mt-2 font-semibold text-white"
          fullWidth
        >
          {t('signin')}
        </Button>
      </form>

      <p className="mt-8 text-sm text-gray-400">
        {t('noAccount')}{' '}
        <Link href="/signup" className="text-gold hover:underline">
          {t('signup')}
        </Link>
      </p>
    </div>
  );
}
