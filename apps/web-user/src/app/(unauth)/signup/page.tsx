'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button, Input, Select, SelectItem } from '@nextui-org/react';
import { Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuthContext } from '@lk68/ui';
import { createHttpClient, createAuthApi, createUserApi } from '@lk68/api-client';

const countryCodes = [
  { label: '+84 (VN)', value: '+84' },
  { label: '+63 (PH)', value: '+63' },
  { label: '+886 (TW)', value: '+886' },
  { label: '+1 (US)', value: '+1' },
];

const schema = z
  .object({
    username: z.string().min(1),
    phone: z.string().min(1),
    country_code: z.string().default('+84'),
    realname: z.string().min(1),
    password: z.string().min(6),
    confirmPassword: z.string().min(1),
    referral: z.string().optional(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    path: ['confirmPassword'],
    message: 'passwordMismatch',
  });

type FormData = z.infer<typeof schema>;

export default function SignUpPage() {
  const t = useTranslations('auth');
  const router = useRouter();
  const { login, setUser } = useAuthContext();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { country_code: '+84' },
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const http = createHttpClient();
      const authApi = createAuthApi(http);
      const res = await authApi.register({
        username: data.username,
        phone: data.phone,
        country_code: data.country_code,
        realname: data.realname,
        password: data.password,
        referral: data.referral,
      });
      const { token } = res as unknown as { token: string };
      login(token);

      const userApi = createUserApi(http);
      try {
        const userRes = await userApi.getInfo();
        setUser(userRes as unknown as Parameters<typeof setUser>[0]);
      } catch {}

      toast.success(t('registerSuccess'));
      router.replace('/');
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Registration failed';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center px-6 pt-16 pb-10">
      <h1 className="gradient-text-tr mb-2 text-4xl font-bold font-heading">
        LK68
      </h1>
      <p className="mb-8 text-sm text-gray-400">{t('signup')}</p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex w-full max-w-sm flex-col gap-4"
      >
        <Input
          {...register('username')}
          label={t('username')}
          variant="bordered"
          isInvalid={!!errors.username}
          errorMessage={errors.username && t('usernameRequired')}
          classNames={{
            inputWrapper: 'border-border bg-surface',
            label: 'text-gray-400',
          }}
        />

        <div className="flex gap-2">
          <Select
            label={t('countryCode')}
            variant="bordered"
            defaultSelectedKeys={['+84']}
            className="w-36"
            onChange={(e) =>
              setValue('country_code', e.target.value || '+84')
            }
            classNames={{
              trigger: 'border-border bg-surface',
              label: 'text-gray-400',
            }}
          >
            {countryCodes.map((cc) => (
              <SelectItem key={cc.value} value={cc.value}>
                {cc.label}
              </SelectItem>
            ))}
          </Select>
          <Input
            {...register('phone')}
            label={t('phone')}
            variant="bordered"
            isInvalid={!!errors.phone}
            errorMessage={errors.phone && t('phoneRequired')}
            className="flex-1"
            classNames={{
              inputWrapper: 'border-border bg-surface',
              label: 'text-gray-400',
            }}
          />
        </div>

        <Input
          {...register('realname')}
          label={t('realname')}
          variant="bordered"
          isInvalid={!!errors.realname}
          errorMessage={errors.realname && t('realnameRequired')}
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
          errorMessage={errors.password && t('passwordMinLength')}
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

        <Input
          {...register('confirmPassword')}
          label={t('confirmPassword')}
          type={showPassword ? 'text' : 'password'}
          variant="bordered"
          isInvalid={!!errors.confirmPassword}
          errorMessage={errors.confirmPassword && t('passwordMismatch')}
          classNames={{
            inputWrapper: 'border-border bg-surface',
            label: 'text-gray-400',
          }}
        />

        <Input
          {...register('referral')}
          label={t('referralCode')}
          variant="bordered"
          classNames={{
            inputWrapper: 'border-border bg-surface',
            label: 'text-gray-400',
          }}
        />

        <Button
          type="submit"
          isLoading={loading}
          className="bg-btn-gradient mt-2 font-semibold text-white"
          fullWidth
        >
          {t('signup')}
        </Button>
      </form>

      <p className="mt-8 text-sm text-gray-400">
        {t('haveAccount')}{' '}
        <Link href="/signin" className="text-gold hover:underline">
          {t('signin')}
        </Link>
      </p>
    </div>
  );
}
