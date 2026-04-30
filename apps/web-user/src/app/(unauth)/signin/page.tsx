'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import {
  Button,
  Input,
  Checkbox,
  Select,
  SelectItem,
} from '@nextui-org/react';
import { Eye, EyeOff, MessageCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuthContext } from '@lk68/ui';
import { createHttpClient, createAuthApi, createUserApi } from '@lk68/api-client';
import { setLocale, getLocale, locales, type Locale } from '@/i18n/config';
import { COUNTRIES } from './countries';

type Tab = 'username' | 'phone';

const localeLabels: Record<Locale, string> = {
  'vi-VN': 'Tiếng Việt',
  'en-US': 'English',
  'zh-TW': '繁體中文',
};

export default function SignInPage() {
  const t = useTranslations('auth');
  const router = useRouter();
  const { login, setUser } = useAuthContext();
  const [tab, setTab] = useState<Tab>('username');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    account: '',
    password: '',
    phone: '',
    otp: '',
    country_code: '+84',
  });
  const [otpCountdown, setOtpCountdown] = useState(0);
  const [sendingOtp, setSendingOtp] = useState(false);
  const currentLocale = typeof window !== 'undefined' ? getLocale() : 'vi-VN';

  const update =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((s) => ({ ...s, [key]: e.target.value }));

  const handleSendOtp = async () => {
    if (!form.phone) {
      toast.error(t('phoneRequired'));
      return;
    }
    setSendingOtp(true);
    try {
      const http = createHttpClient();
      const authApi = createAuthApi(http);
      await authApi.sendOtp({
        type: 'login',
        phone: form.phone.trim(),
        country_code: form.country_code,
      });
      toast.success('OTP sent');
      setOtpCountdown(60);
      const id = setInterval(() => {
        setOtpCountdown((v) => {
          if (v <= 1) {
            clearInterval(id);
            return 0;
          }
          return v - 1;
        });
      }, 1000);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to send OTP';
      toast.error(message);
    } finally {
      setSendingOtp(false);
    }
  };

  const handleSubmit = async () => {
    if (tab === 'phone') {
      if (!form.phone || !form.otp) {
        toast.error(t('phoneRequired'));
        return;
      }
    } else {
      if (!form.account || !form.password) {
        toast.error(t('usernameRequired'));
        return;
      }
    }

    setLoading(true);
    try {
      const http = createHttpClient();
      const authApi = createAuthApi(http);
      const res = await authApi.login(
        tab === 'phone'
          ? {
              type: 'phone',
              account: form.phone.trim(),
              otp: form.otp.trim(),
              country_code: form.country_code,
            }
          : {
              type: 'username',
              account: form.account,
              password: form.password,
            },
      );
      const { token } = res as unknown as { token: string };
      login(token, rememberMe);

      const userApi = createUserApi(http);
      try {
        const userRes = await userApi.getInfo();
        setUser(userRes as unknown as Parameters<typeof setUser>[0]);
      } catch {}

      router.replace('/');
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Login failed';
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const inputClasses = {
    inputWrapper: [
      'h-11 rounded-none border border-[#FFF6D7] bg-[#0D141C] shadow-none',
      'data-[hover=true]:bg-[#0D141C] data-[hover=true]:border-[#FFF6D7]',
      'group-data-[focus=true]:bg-[#0D141C] group-data-[focus=true]:border-[#FFF6D7]',
      'data-[focus=true]:bg-[#0D141C] data-[focus=true]:border-[#FFF6D7]',
      'data-[focus-visible=true]:!outline-none data-[focus-visible=true]:!ring-0',
      'data-[focus-visible=true]:!ring-offset-0 data-[focus-visible=true]:!shadow-none',
    ].join(' '),
    input:
      'text-sm text-white placeholder:text-white/50 placeholder:text-sm focus:outline-none',
    innerWrapper: 'bg-transparent',
  } as const;

  return (
    <div className="relative flex min-h-[100dvh] flex-col items-center justify-center px-4 py-10">
      <img
        src="/images/main-bg.jpg"
        alt=""
        aria-hidden
        className="unauth-bg pointer-events-none absolute inset-0 h-full w-full select-none object-cover"
      />

      <img
        src="/images/logo.png"
        alt="LK68VIP"
        className="h-[5.625rem] w-[13.3125rem] object-contain"
      />

      <div className="relative mt-7 w-full max-w-[675px] overflow-hidden ring-1 ring-inset ring-[rgb(146_82_7)]">
        <img
          src="/images/box-header.png"
          alt=""
          className="absolute left-0 top-0 h-[4rem] w-full"
        />

        <div className="relative mt-[1rem] flex items-center justify-center space-x-4">
          <img
            src="/images/game-header-line-left.svg"
            alt=""
            className="max-w-[3rem] flex-1"
          />
          <div className="gradient-text-tr font-montserrat px-1 text-base font-bold italic uppercase">
            {t('signin')}
          </div>
          <img
            src="/images/game-header-line-right.svg"
            alt=""
            className="max-w-[3rem] flex-1"
          />
        </div>

        <div className="h-3" />

        <div className="mx-auto w-[85%] space-y-2.5 py-6">
          <div className="mb-4 flex w-full items-center justify-center gap-16">
            {(['username', 'phone'] as const).map((key) => {
              const active = tab === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setTab(key)}
                  className={`relative py-3 text-center text-sm transition-all duration-300 ${
                    active ? 'gradient-text-tr' : 'text-white'
                  }`}
                >
                  {key === 'username' ? t('tabUsername') : t('tabPhone')}
                  <div
                    className={`absolute bottom-0 left-2 right-2 flex items-center transition-all ${
                      active ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <div className="h-1 w-1 rotate-45 bg-[#AE7B40]" />
                    <div className="h-[0.03125rem] w-full flex-1 bg-[#AE7B40]" />
                    <div className="h-1 w-1 rotate-45 bg-[#AE7B40]" />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="relative min-h-[7.1875rem] overflow-hidden">
            <div
              className={`absolute inset-0 space-y-2.5 transition-transform duration-500 ease-in-out ${
                tab === 'username' ? 'translate-x-0' : '-translate-x-full'
              }`}
            >
              <Input
                placeholder={t('username').toUpperCase()}
                size="sm"
                isClearable
                value={form.account}
                onValueChange={(v) =>
                  setForm((s) => ({ ...s, account: v }))
                }
                onClear={() => setForm((s) => ({ ...s, account: '' }))}
                classNames={inputClasses}
              />
              <Input
                placeholder={t('password').toUpperCase()}
                size="sm"
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onValueChange={(v) =>
                  setForm((s) => ({ ...s, password: v }))
                }
                endContent={
                  <button
                    type="button"
                    aria-label="toggle password"
                    className="focus:outline-none"
                    onClick={() => setShowPassword((v) => !v)}
                  >
                    {showPassword ? (
                      <EyeOff className="pointer-events-none h-5 w-5 text-white/50" />
                    ) : (
                      <Eye className="pointer-events-none h-5 w-5 text-white/50" />
                    )}
                  </button>
                }
                classNames={inputClasses}
              />
            </div>

            <div
              className={`absolute inset-0 space-y-2.5 transition-transform duration-500 ease-in-out ${
                tab === 'phone' ? 'translate-x-0' : 'translate-x-full'
              }`}
            >
              <Input
                placeholder={t('phone').toUpperCase()}
                size="sm"
                isClearable
                inputMode="tel"
                value={form.phone}
                onValueChange={(v) => setForm((s) => ({ ...s, phone: v }))}
                onClear={() => setForm((s) => ({ ...s, phone: '' }))}
                startContent={
                  <Select
                    aria-label="country-code"
                    size="sm"
                    selectedKeys={[form.country_code]}
                    onChange={(e) =>
                      setForm((s) => ({
                        ...s,
                        country_code: e.target.value || s.country_code,
                      }))
                    }
                    disallowEmptySelection
                    classNames={{
                      base: 'w-[6.5rem]',
                      trigger:
                        '!bg-transparent border-0 p-0 min-h-0 h-9 shadow-none data-[hover=true]:!bg-transparent data-[focus=true]:!bg-transparent data-[open=true]:!bg-transparent',
                      value: 'text-white text-xs text-center',
                      popoverContent:
                        'rounded-none bg-[#0D141C] border border-[#FFF6D7] w-[15rem]',
                      innerWrapper: '!bg-transparent',
                    }}
                    renderValue={(items) =>
                      items.map((it) => {
                        const c = COUNTRIES.find(
                          (cc) => cc.dial_code === it.key,
                        );
                        return (
                          <div
                            key={String(it.key)}
                            className="flex w-full items-center justify-center gap-1.5"
                          >
                            <span className="text-base leading-none">
                              {c?.flag}
                            </span>
                            <span className="text-xs">{c?.dial_code}</span>
                          </div>
                        );
                      })
                    }
                  >
                    {COUNTRIES.map((c) => (
                      <SelectItem
                        key={c.dial_code}
                        value={c.dial_code}
                        textValue={`${c.dial_code} ${c.name}`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-base leading-none">
                            {c.flag}
                          </span>
                          <span className="w-12 flex-shrink-0">
                            {c.dial_code}
                          </span>
                          <span className="max-w-[8rem] flex-1 truncate">
                            {c.name}
                          </span>
                        </div>
                      </SelectItem>
                    ))}
                  </Select>
                }
                classNames={{
                  ...inputClasses,
                  inputWrapper: `${inputClasses.inputWrapper} h-12`,
                }}
              />
              <Input
                placeholder={t('otp').toUpperCase()}
                size="sm"
                value={form.otp}
                onValueChange={(v) => setForm((s) => ({ ...s, otp: v }))}
                maxLength={6}
                classNames={inputClasses}
                endContent={
                  <Button
                    size="sm"
                    onPress={handleSendOtp}
                    isDisabled={sendingOtp || otpCountdown > 0}
                    isLoading={sendingOtp}
                    className="bg-btn-gradient relative flex items-center justify-center rounded-none rounded-tl-[0.5rem] rounded-br-[0.5rem] border-[0.09375rem] border-[#FFF6D7] text-[#E6D8B9]"
                  >
                    <span className="text-xs">
                      {otpCountdown > 0 ? `${otpCountdown}s` : t('sendOtp')}
                    </span>
                  </Button>
                }
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <Checkbox
              isSelected={rememberMe}
              onValueChange={setRememberMe}
              color="warning"
              classNames={{
                label: 'font-semibold text-xs text-white',
                wrapper: 'rounded-[0.0625rem] before:rounded-none after:rounded-none',
                icon: 'text-[#AE7B40]',
              }}
            >
              {t('rememberMe')}
            </Checkbox>
            <Link
              href="/reset-password"
              className="font-exo text-right text-xs font-medium capitalize tracking-tight text-[#989898]"
            >
              {t('forgotPassword')}
            </Link>
          </div>

          <div className="flex flex-col gap-3 py-2">
            <Button
              onPress={handleSubmit}
              isDisabled={loading}
              isLoading={loading}
              className="bg-btn-gradient-lg flex h-[2.6875rem] w-full items-center justify-center rounded-none rounded-tl-[0.625rem] rounded-br-[0.625rem] border-[0.09375rem] border-[#FFF6D7]"
            >
              <div className="font-montserrat text-center text-base font-semibold leading-snug text-[#E6D8B9]">
                {t('signin')}
              </div>
            </Button>
            <Button
              as={Link}
              href="/signup"
              className="bg-btn-gradient-lg flex h-[2.6875rem] w-full items-center justify-center rounded-none rounded-tl-[0.625rem] rounded-br-[0.625rem] border-[0.09375rem] border-[#FFF6D7]"
            >
              <div className="font-montserrat text-center text-base font-semibold leading-snug text-[#E6D8B9]">
                {t('registerNow')}
              </div>
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-5 flex w-full max-w-[675px] justify-end">
        <select
          value={currentLocale}
          onChange={(e) => setLocale(e.target.value as Locale)}
          className="rounded-md border border-border-light bg-surface px-3 py-1.5 text-xs text-gray-300 outline-none focus:border-gold"
        >
          {locales.map((loc) => (
            <option key={loc} value={loc} className="bg-surface text-gray-200">
              {localeLabels[loc]}
            </option>
          ))}
        </select>
      </div>

      <a
        href="#"
        aria-label={t('customerService')}
        className="fixed bottom-6 left-4 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-green-600 shadow-lg ring-2 ring-green-300/40 transition hover:scale-105"
      >
        <MessageCircle size={22} className="text-white" />
      </a>
    </div>
  );
}
