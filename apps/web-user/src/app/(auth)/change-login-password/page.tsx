'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button, Input } from '@nextui-org/react';
import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { createHttpClient, createUserApi } from '@lk68/api-client';

export default function ChangeLoginPasswordPage() {
  const t = useTranslations('profile');
  const tAuth = useTranslations('auth');
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const schema = z
    .object({
      old_password: z.string().min(1, tAuth('passwordRequired')),
      new_password: z.string().min(6, tAuth('passwordMinLength')),
      confirm: z.string().min(1, tAuth('passwordRequired')),
    })
    .refine((d) => d.new_password === d.confirm, {
      message: tAuth('passwordMismatch'),
      path: ['confirm'],
    });

  type FormData = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      const http = createHttpClient();
      const userApi = createUserApi(http);
      await userApi.changeLoginPassword({
        old_password: data.old_password,
        new_password: data.new_password,
      });
      toast.success(t('passwordChanged'));
      router.back();
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'Failed');
    } finally {
      setLoading(false);
    }
  };

  const inputClasses = {
    inputWrapper: 'border-border bg-surface',
    label: 'text-gray-400',
  };

  const eyeBtn = (show: boolean, toggle: () => void) => (
    <button type="button" className="text-gray-400" onClick={toggle}>
      {show ? <EyeOff size={18} /> : <Eye size={18} />}
    </button>
  );

  return (
    <div className="p-4">
      <button onClick={() => router.back()} className="mb-4 flex items-center gap-1 text-sm text-gray-400">
        <ArrowLeft size={18} /> {t('changeLoginPassword')}
      </button>

      <h1 className="mb-6 text-xl font-bold">{t('changeLoginPassword')}</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
        <Input
          {...register('old_password')}
          label={t('oldPassword')}
          type={showOld ? 'text' : 'password'}
          variant="bordered"
          isInvalid={!!errors.old_password}
          errorMessage={errors.old_password?.message}
          endContent={eyeBtn(showOld, () => setShowOld(!showOld))}
          classNames={inputClasses}
        />
        <Input
          {...register('new_password')}
          label={t('newPassword')}
          type={showNew ? 'text' : 'password'}
          variant="bordered"
          isInvalid={!!errors.new_password}
          errorMessage={errors.new_password?.message}
          endContent={eyeBtn(showNew, () => setShowNew(!showNew))}
          classNames={inputClasses}
        />
        <Input
          {...register('confirm')}
          label={t('confirmNewPassword')}
          type={showConfirm ? 'text' : 'password'}
          variant="bordered"
          isInvalid={!!errors.confirm}
          errorMessage={errors.confirm?.message}
          endContent={eyeBtn(showConfirm, () => setShowConfirm(!showConfirm))}
          classNames={inputClasses}
        />

        <Button
          type="submit"
          isLoading={loading}
          className="bg-btn-gradient mt-2 font-semibold text-white"
          fullWidth
        >
          {t('changeLoginPassword')}
        </Button>
      </form>
    </div>
  );
}
