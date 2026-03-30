'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button, Input, Select, SelectItem } from '@nextui-org/react';
import { Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { createHttpClient, createAuthApi } from '@lk68/api-client';

const countryCodes = [
  { label: '+84 (VN)', value: '+84' },
  { label: '+63 (PH)', value: '+63' },
  { label: '+886 (TW)', value: '+886' },
  { label: '+1 (US)', value: '+1' },
];

const schema = z
  .object({
    phone: z.string().min(1),
    country_code: z.string().default('+84'),
    otp: z.string().min(1),
    password: z.string().min(6),
    confirmPassword: z.string().min(1),
  })
  .refine((d) => d.password === d.confirmPassword, {
    path: ['confirmPassword'],
    message: 'passwordMismatch',
  });

type FormData = z.infer<typeof schema>;

export default function ResetPasswordPage() {
  const t = useTranslations('auth');
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [otpCountdown, setOtpCountdown] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const {
    register,
    handleSubmit,
    getValues,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { country_code: '+84' },
  });

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleSendOtp = useCallback(async () => {
    const phone = getValues('phone');
    const country_code = getValues('country_code');
    if (!phone) {
      toast.error(t('phoneRequired'));
      return;
    }
    try {
      const http = createHttpClient();
      const authApi = createAuthApi(http);
      await authApi.sendOtp({ type: 'reset_password', phone, country_code });
      toast.success(t('sendOtp'));
      setOtpCountdown(60);
      timerRef.current = setInterval(() => {
        setOtpCountdown((prev) => {
          if (prev <= 1) {
            if (timerRef.current) clearInterval(timerRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Failed to send OTP';
      toast.error(message);
    }
  }, [getValues, t]);

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const http = createHttpClient();
      const authApi = createAuthApi(http);
      await authApi.resetPassword({
        phone: data.phone,
        country_code: data.country_code,
        password: data.password,
        otp: data.otp,
      });
      toast.success(t('resetPassword'));
      router.replace('/signin');
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Reset failed';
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
      <p className="mb-10 text-sm text-gray-400">{t('resetPassword')}</p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex w-full max-w-sm flex-col gap-4"
      >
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

        <div className="flex gap-2">
          <Input
            {...register('otp')}
            label={t('otp')}
            variant="bordered"
            isInvalid={!!errors.otp}
            errorMessage={errors.otp && t('otpRequired')}
            className="flex-1"
            classNames={{
              inputWrapper: 'border-border bg-surface',
              label: 'text-gray-400',
            }}
          />
          <Button
            type="button"
            variant="bordered"
            className="mt-1 min-w-[100px] border-border text-gold"
            isDisabled={otpCountdown > 0}
            onPress={handleSendOtp}
          >
            {otpCountdown > 0 ? `${otpCountdown}s` : t('sendOtp')}
          </Button>
        </div>

        <Input
          {...register('password')}
          label={t('newPassword')}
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

        <Button
          type="submit"
          isLoading={loading}
          className="bg-btn-gradient mt-2 font-semibold text-white"
          fullWidth
        >
          {t('resetPassword')}
        </Button>
      </form>

      <p className="mt-8 text-sm text-gray-400">
        <Link href="/signin" className="text-gold hover:underline">
          {t('signin')}
        </Link>
      </p>
    </div>
  );
}
