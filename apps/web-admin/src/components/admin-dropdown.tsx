'use client';

import { useState, useRef, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { LogOut, ChevronDown, UserCircle } from 'lucide-react';
import { useAuthContext } from '@lk68/ui';
import { useAdminStore } from '@/stores/admin';
import { useTagsStore } from '@/stores/tags';

export function AdminDropdown() {
  const t = useTranslations('navbar');
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { logout } = useAuthContext();
  const admin = useAdminStore((s) => s.admin);
  const clearAdmin = useAdminStore((s) => s.clearAdmin);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    clearAdmin();
    useTagsStore.getState().closeAll();
    logout();
    window.location.href = '/login';
  };

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
      >
        <UserCircle className="h-5 w-5" />
        <span className="hidden sm:inline">{admin?.username ?? 'Admin'}</span>
        <ChevronDown className="h-3 w-3" />
      </button>

      {open && (
        <div className="absolute right-0 top-full z-50 mt-1 min-w-[140px] rounded-md border border-border bg-white py-1 shadow-md">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-2 px-3 py-1.5 text-sm text-destructive hover:bg-accent"
          >
            <LogOut className="h-4 w-4" />
            {t('logout')}
          </button>
        </div>
      )}
    </div>
  );
}
