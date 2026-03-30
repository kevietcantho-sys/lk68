'use client';

import { useEffect, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useAuthContext } from '@lk68/ui';
import { createHttpClient, createUserApi } from '@lk68/api-client';
import {
  Home,
  Gamepad2,
  ArrowDownToLine,
  ArrowUpFromLine,
  UserCircle,
} from 'lucide-react';

const navItems = [
  { key: 'home', href: '/', icon: Home },
  { key: 'game', href: '/game', icon: Gamepad2 },
  { key: 'deposit', href: '/deposit', icon: ArrowDownToLine },
  { key: 'withdraw', href: '/withdraw', icon: ArrowUpFromLine },
  { key: 'profile', href: '/profile', icon: UserCircle },
] as const;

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
    fetchedRef.current = true;
    const http = createHttpClient();
    const userApi = createUserApi(http);
    userApi.getInfo().then((res) => {
      setUser(res as unknown as Parameters<typeof setUser>[0]);
    }).catch(() => {});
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
      <header className="sticky top-0 z-50 flex h-14 items-center justify-between border-b border-border bg-surface px-4">
        <span className="gradient-text-tr text-lg font-bold font-heading">
          LK68
        </span>
      </header>

      <main className="flex-1 pb-16">{children}</main>

      <nav className="fixed bottom-0 left-0 right-0 z-50 flex h-14 items-center justify-around border-t border-border bg-surface">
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
