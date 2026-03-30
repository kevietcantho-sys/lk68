'use client';

import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Avatar, Button, Select, SelectItem } from '@nextui-org/react';
import {
  Copy,
  ChevronRight,
  Lock,
  KeyRound,
  Globe,
  LogOut,
} from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuthContext } from '@lk68/ui';
import type { User } from '@lk68/types';
import { locales, getLocale, setLocale, type Locale } from '@/i18n';

const LOCALE_LABELS: Record<string, string> = {
  'en-US': 'English',
  'vi-VN': 'Tiếng Việt',
  'zh-TW': '繁體中文',
};

function maskPhone(phone: string) {
  if (!phone || phone.length < 6) return phone || '—';
  return phone.slice(0, 3) + '****' + phone.slice(-3);
}

export default function ProfilePage() {
  const t = useTranslations('profile');
  const tCommon = useTranslations('common');
  const router = useRouter();
  const { user, logout } = useAuthContext();
  const currentLocale = getLocale();
  const u = user as User | null;

  const copyInvitationCode = async () => {
    if (!u?.invitation_code) return;
    try {
      await navigator.clipboard.writeText(u.invitation_code);
      toast.success(tCommon('copySuccess'));
    } catch {
      toast.error(tCommon('error'));
    }
  };

  const handleLogout = () => {
    logout();
    router.replace('/signin');
  };

  const menuItems = [
    {
      label: t('changeLoginPassword'),
      icon: Lock,
      href: '/change-login-password',
    },
    {
      label: t('changeTransactionPassword'),
      icon: KeyRound,
      href: '/change-transaction-password',
    },
  ];

  return (
    <div className="flex flex-col gap-4 p-4">
      <div className="flex flex-col items-center gap-3 rounded-xl border border-border bg-surface p-6">
        <Avatar
          src={u?.avatar || undefined}
          name={u?.nickname?.charAt(0) || u?.username?.charAt(0) || '?'}
          size="lg"
          className="h-20 w-20 text-2xl"
          classNames={{ base: 'bg-surface-light border-2 border-gold' }}
        />
        <div className="text-center">
          <p className="gradient-text-tr text-xl font-bold">
            {u?.nickname || u?.username || '—'}
          </p>
          <p className="text-sm text-gray-400">@{u?.username || '—'}</p>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-surface">
        <InfoRow label={t('phone')} value={maskPhone(u?.phone || '')} />
        <InfoRow
          label={t('invitationCode')}
          value={u?.invitation_code || '—'}
          action={
            u?.invitation_code ? (
              <button onClick={copyInvitationCode} className="text-gold">
                <Copy size={16} />
              </button>
            ) : undefined
          }
        />
      </div>

      <div className="rounded-xl border border-border bg-surface">
        {menuItems.map((item) => (
          <button
            key={item.href}
            onClick={() => router.push(item.href)}
            className="flex w-full items-center justify-between border-b border-border px-4 py-3.5 last:border-b-0"
          >
            <div className="flex items-center gap-3">
              <item.icon size={18} className="text-gray-400" />
              <span className="text-sm">{item.label}</span>
            </div>
            <ChevronRight size={16} className="text-gray-500" />
          </button>
        ))}

        <div className="flex items-center justify-between border-b border-border px-4 py-3 last:border-b-0">
          <div className="flex items-center gap-3">
            <Globe size={18} className="text-gray-400" />
            <span className="text-sm">{t('language')}</span>
          </div>
          <Select
            size="sm"
            variant="flat"
            selectedKeys={[currentLocale]}
            onChange={(e) => {
              if (e.target.value) setLocale(e.target.value as Locale);
            }}
            className="w-32"
            classNames={{
              trigger: 'bg-surface-light min-h-8 h-8',
              value: 'text-xs',
            }}
            aria-label={t('language')}
          >
            {locales.map((loc) => (
              <SelectItem key={loc} textValue={LOCALE_LABELS[loc] || loc}>
                {LOCALE_LABELS[loc] || loc}
              </SelectItem>
            ))}
          </Select>
        </div>
      </div>

      <Button
        className="mt-4 w-full bg-red-600 font-semibold text-white"
        startContent={<LogOut size={16} />}
        onPress={handleLogout}
      >
        {t('logout')}
      </Button>
    </div>
  );
}

function InfoRow({
  label,
  value,
  action,
}: {
  label: string;
  value: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between border-b border-border px-4 py-3.5 last:border-b-0">
      <span className="text-sm text-gray-400">{label}</span>
      <div className="flex items-center gap-2">
        <span className="text-sm">{value}</span>
        {action}
      </div>
    </div>
  );
}
