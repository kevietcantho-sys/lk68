'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useAuthContext, useAuth } from '@lk68/ui';
import { createHttpClient, createUserApi } from '@lk68/api-client';
import {
  Home,
  Gamepad2,
  ArrowDownToLine,
  ArrowUpFromLine,
  UserCircle,
  ChevronDown,
  Wallet,
  History,
  LogOut,
  Copy,
  Check,
} from 'lucide-react';
import { getLocale, setLocale, type Locale } from '@/i18n/config';

const LANG_OPTIONS: { code: Locale; name: string; flag: string }[] = [
  { code: 'vi-VN', name: 'Tiếng Việt', flag: '🇻🇳' },
  { code: 'en-US', name: 'English', flag: '🇺🇸' },
  { code: 'zh-TW', name: '繁體中文', flag: '🇹🇼' },
];

const navItems = [
  { key: 'home', href: '/', icon: Home },
  { key: 'game', href: '/game', icon: Gamepad2 },
  { key: 'deposit', href: '/deposit', icon: ArrowDownToLine },
  { key: 'withdraw', href: '/withdraw', icon: ArrowUpFromLine },
  { key: 'profile', href: '/profile', icon: UserCircle },
] as const;

// ─── LanguageDropdown ────────────────────────────────────────────────────────

function LanguageDropdown() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<Locale>('vi-VN');
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setCurrent(getLocale());
  }, []);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  const active = LANG_OPTIONS.find((l) => l.code === current) ?? LANG_OPTIONS[0];

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex h-[1.75rem] items-center gap-1 rounded px-2 text-xs text-[#FFF6D7] hover:bg-white/10"
      >
        <span className="text-base leading-none">{active.flag}</span>
        <span className="hidden md:inline">{active.name}</span>
        <ChevronDown size={14} className="hidden md:inline" />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 mt-1 min-w-[10rem] rounded-md border border-[rgb(146_82_7)] bg-[#0D141C] p-1 shadow-xl">
          {LANG_OPTIONS.map((l) => (
            <button
              key={l.code}
              type="button"
              onClick={() => setLocale(l.code)}
              className={`flex w-full items-center gap-2 rounded px-2 py-1.5 text-left text-sm ${
                l.code === current
                  ? 'bg-white/10 text-[#FFF6D7]'
                  : 'text-[#FFF6D7]/80 hover:bg-white/5'
              }`}
            >
              <span className="text-base leading-none">{l.flag}</span>
              <span>{l.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── HeaderActions ───────────────────────────────────────────────────────────

function HeaderActions() {
  const tWallet = useTranslations('wallet');

  return (
    <div className="flex items-center gap-2">
      <Link
        href="/deposit"
        className="bg-btn-gradient relative flex h-[1.5rem] min-w-[3.5rem] items-center justify-center rounded-tl-[0.3125rem] rounded-br-[0.3125rem] border-[0.09375rem] border-[#FFF6D7] px-4 text-xs text-white no-underline"
      >
        {tWallet('depositButton')}
      </Link>
      <Link
        href="/withdraw"
        className="bg-btn-gradient relative flex h-[1.5rem] min-w-[3.5rem] items-center justify-center rounded-tl-[0.3125rem] rounded-br-[0.3125rem] border-[0.09375rem] border-[#FFF6D7] px-4 text-xs text-white no-underline"
      >
        {tWallet('withdrawButton')}
      </Link>
    </div>
  );
}

// ─── AccountMenu ─────────────────────────────────────────────────────────────

function AccountMenu() {
  const tMenu = useTranslations('menu');
  const tMenuDesc = useTranslations('menuDescription');
  const router = useRouter();
  const { logout } = useAuthContext();
  const user = useAuth((state) => state.user);
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  const items = [
    {
      key: 'profile',
      label: tMenu('profile'),
      desc: tMenuDesc('profile'),
      icon: UserCircle,
      href: '/profile',
    },
    {
      key: 'wallet',
      label: tMenu('wallet'),
      desc: tMenuDesc('wallet'),
      icon: Wallet,
      href: '/wallet',
    },
    {
      key: 'betHistory',
      label: tMenu('betHistory'),
      desc: tMenuDesc('betHistory'),
      icon: History,
      href: '/bet-history',
    },
  ];

  const u = user as
    | { id?: number; nickname?: string | null; username?: string | null; avatar?: string | null }
    | null;
  const username = u?.username || tMenu('me');
  const displayName = u?.nickname || u?.username || tMenu('me');
  const uid = u?.id != null ? String(u.id) : '';
  const avatar = u?.avatar || '';

  const onCopyUid = async () => {
    if (!uid) return;
    try {
      await navigator.clipboard.writeText(uid);
      setCopied(true);
      setTimeout(() => setCopied(false), 5000);
    } catch {}
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex h-[2rem] items-center gap-1.5 rounded-md px-2 text-sm text-[#FFF6D7] hover:bg-white/10"
      >
        <UserCircle size={18} className="text-[#FFF6D7]" />
        <span className="hidden max-w-[6rem] truncate md:inline">{username}</span>
        <ChevronDown
          size={16}
          className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && (
        <div className="absolute right-0 top-full z-50 mt-1 min-w-[16rem] rounded-md border border-[#e5e7eb] bg-[#0D141C] p-1 shadow-xl">
          <div className="flex items-center gap-3 border-b border-[#e5e7eb] px-3 py-3">
            <img
              src={avatar || '/images/user-demo.png'}
              alt={displayName}
              className="h-10 w-10 flex-shrink-0 rounded-full object-cover"
            />
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold text-[#FFF6D7]">
                {displayName}
              </div>
              <button
                type="button"
                onClick={onCopyUid}
                disabled={!uid}
                className="mt-0.5 flex items-center gap-1 text-xs text-[#FFF6D7]/60 hover:text-[#FFF6D7] disabled:opacity-60"
              >
                <span>ID: {uid || '—'}</span>
                {copied ? (
                  <Check size={12} className="text-green-400" />
                ) : (
                  <Copy size={12} />
                )}
              </button>
            </div>
          </div>
          <ul className="py-1">
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.key}>
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      router.push(item.href);
                    }}
                    className="flex w-full items-center gap-3 rounded px-3 py-2 text-left text-[#FFF6D7]/80 hover:bg-white/5 hover:text-[#FFF6D7]"
                  >
                    <Icon size={18} className="flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium">{item.label}</div>
                      <div className="text-[0.6875rem] text-[#FFF6D7]/50">
                        {item.desc}
                      </div>
                    </div>
                  </button>
                </li>
              );
            })}
            <li>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  logout();
                  router.replace('/signin');
                }}
                className="flex w-full items-center gap-3 rounded px-3 py-2 text-left text-red-300 hover:bg-red-500/10 hover:text-red-200"
              >
                <LogOut size={18} className="flex-shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-medium">{tMenu('logout')}</div>
                  <div className="text-[0.6875rem] text-red-300/60">
                    {tMenuDesc('logout')}
                  </div>
                </div>
              </button>
            </li>
          </ul>
        </div>
      )}
    </div>
  );
}

// ─── AuthLayout ──────────────────────────────────────────────────────────────

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, isLoading, setUser } = useAuthContext();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations('nav');
  const fetchedRef = useRef(false);

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated) {
      router.replace('/signin');
    }
  }, [isAuthenticated, isLoading, router]);

  useEffect(() => {
    if (!isAuthenticated || fetchedRef.current) return;
    const http = createHttpClient();
    const userApi = createUserApi(http);
    userApi
      .getInfo()
      .then((res) => {
        fetchedRef.current = true;
        setUser(res as unknown as Parameters<typeof setUser>[0]);
      })
      .catch((err) => {
        console.error('[AuthLayout] failed to fetch user info:', err);
      });
  }, [isAuthenticated, setUser]);

  if (isLoading || !isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
      </div>
    );
  }

  const activeTab = navItems.find((item) => {
    if (item.href === '/') return pathname === '/';
    return pathname?.startsWith(item.href);
  })?.key;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="nav-bg sticky top-0 z-40 flex h-[2.6875rem] items-center justify-center md:h-[2.4rem]">
        <div className="mx-auto flex w-full max-w-[51.875rem] items-center justify-between px-3 md:px-4">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center">
              <img
                src="/images/logo.png"
                alt="LK68"
                className="h-[2rem] w-auto object-contain"
              />
            </Link>
            <LanguageDropdown />
          </div>
          <div className="flex items-center gap-2 md:gap-3">
            <HeaderActions />
            <AccountMenu />
          </div>
        </div>
      </header>

      <main className="flex-1 pb-16 md:pb-0">{children}</main>

      <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-14 items-center justify-around border-t border-border bg-surface md:hidden">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.key;
          return (
            <Link
              key={item.key}
              href={item.href}
              className={`flex flex-col items-center gap-0.5 text-xs ${
                isActive ? 'text-gold' : 'text-gray-400'
              }`}
            >
              <Icon size={20} />
              <span>{t(item.key)}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
