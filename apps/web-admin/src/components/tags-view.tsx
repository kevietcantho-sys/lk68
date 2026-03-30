'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTagsStore, type TagItem } from '@/stores/tags';

const ROUTE_LABEL_MAP: Record<string, string> = {
  '/': 'Dashboard',
  '/user/list': 'User List',
  '/user/insights': 'User Insights',
  '/user/wallets': 'Wallets',
  '/user/login-logs': 'Login Logs',
  '/game/tables': 'Tables',
  '/game/rounds': 'Rounds',
  '/game/board': 'Board',
  '/game/control-room': 'Control Room',
  '/game/result-adjustment': 'Result Adjustment',
  '/game/bet-options': 'Bet Options',
  '/game/user-bets': 'User Bets',
  '/game/dice-recognition-logs': 'Dice Recognition',
  '/operation/announcements': 'Announcements',
  '/operation/terms': 'Terms',
  '/operation/banners': 'Banners',
  '/operation/customer-service': 'Customer Service',
  '/finance/deposit': 'Deposits',
  '/finance/withdraw': 'Withdrawals',
  '/finance/wallet-adjustments': 'Wallet Adjustments',
  '/finance/payment-gateways': 'Payment Gateways',
  '/report/new-users': 'New Users',
  '/report/deposits': 'Deposits Report',
  '/report/withdrawals': 'Withdrawals Report',
  '/report/bets': 'Bets Report',
  '/report/platform-pnl': 'Platform P&L',
  '/system/roles': 'Roles',
  '/system/admins': 'Admins',
  '/system/admin-log': 'Admin Log',
  '/system/config': 'Config',
};

function getLabel(path: string): string {
  return ROUTE_LABEL_MAP[path] ?? path.split('/').pop() ?? path;
}

export function TagsView() {
  const pathname = usePathname();
  const router = useRouter();
  const { tags, activeTag, addTag, removeTag, closeOthers, closeAll } = useTagsStore();
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number; path: string } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (pathname) {
      addTag({ path: pathname, label: getLabel(pathname), closable: pathname !== '/' });
    }
  }, [pathname, addTag]);

  useEffect(() => {
    const handleClick = () => setContextMenu(null);
    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  const handleContextMenu = (e: React.MouseEvent, tag: TagItem) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY, path: tag.path });
  };

  const handleNavigate = (path: string) => {
    router.push(path);
  };

  const handleClose = (e: React.MouseEvent, path: string) => {
    e.stopPropagation();
    removeTag(path);
    const { activeTag: newActive } = useTagsStore.getState();
    if (activeTag === path) {
      router.push(newActive);
    }
  };

  return (
    <div ref={containerRef} className="relative border-b border-border bg-white px-2">
      <div className="flex items-center gap-1 overflow-x-auto py-1.5 scrollbar-none">
        {tags.map((tag) => (
          <button
            key={tag.path}
            onClick={() => handleNavigate(tag.path)}
            onContextMenu={(e) => handleContextMenu(e, tag)}
            className={cn(
              'group inline-flex shrink-0 items-center gap-1.5 rounded-md border px-3 py-1 text-xs transition-colors',
              tag.path === activeTag
                ? 'border-primary/30 bg-primary/5 text-primary font-medium'
                : 'border-transparent text-muted-foreground hover:bg-accent hover:text-foreground'
            )}
          >
            <span>{tag.label}</span>
            {tag.closable && (
              <span
                onClick={(e) => handleClose(e, tag.path)}
                className="rounded-full p-0.5 opacity-0 hover:bg-muted group-hover:opacity-100"
              >
                <X className="h-3 w-3" />
              </span>
            )}
          </button>
        ))}
      </div>

      {contextMenu && (
        <div
          className="fixed z-50 min-w-[140px] rounded-md border border-border bg-white py-1 shadow-md"
          style={{ left: contextMenu.x, top: contextMenu.y }}
        >
          <button
            onClick={() => { closeOthers(contextMenu.path); setContextMenu(null); }}
            className="w-full px-3 py-1.5 text-left text-xs hover:bg-accent"
          >
            Close Others
          </button>
          <button
            onClick={() => { closeAll(); setContextMenu(null); router.push('/'); }}
            className="w-full px-3 py-1.5 text-left text-xs hover:bg-accent"
          >
            Close All
          </button>
        </div>
      )}
    </div>
  );
}
