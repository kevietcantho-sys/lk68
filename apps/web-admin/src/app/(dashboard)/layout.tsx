'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthContext } from '@lk68/ui';
import { adminApi } from '@/lib/api';
import { useAdminStore } from '@/stores/admin';
import { Sidebar } from '@/components/sidebar';
import { TagsView } from '@/components/tags-view';
import { Breadcrumb } from '@/components/breadcrumb';
import { AdminDropdown } from '@/components/admin-dropdown';
import { LanguageSelector } from '@/components/language-selector';
import type { Admin } from '@lk68/types';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [ready, setReady] = useState(false);
  const router = useRouter();
  const { isAuthenticated, isLoading, setUser } = useAuthContext();
  const setAdminInfo = useAdminStore((s) => s.setAdminInfo);
  const admin = useAdminStore((s) => s.admin);

  useEffect(() => {
    if (isLoading) return;

    if (!isAuthenticated) {
      router.replace('/login');
      return;
    }

    if (admin) {
      setReady(true);
      return;
    }

    adminApi
      .getInfo()
      .then((res) => {
        const info = res as unknown as { user: Admin; permissions: string[] };
        setUser(info.user);
        setAdminInfo(info.user, info.permissions);
        setReady(true);
      })
      .catch(() => {
        router.replace('/login');
      });
  }, [isLoading, isAuthenticated, admin, router, setUser, setAdminInfo]);

  if (isLoading || !ready) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary border-t-transparent" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 border-b border-border flex items-center justify-between px-6 bg-white shrink-0">
          <Breadcrumb />
          <div className="flex items-center gap-2">
            <LanguageSelector />
            <AdminDropdown />
          </div>
        </header>
        <TagsView />
        <main className="flex-1 overflow-auto bg-muted/30">{children}</main>
      </div>
    </div>
  );
}
