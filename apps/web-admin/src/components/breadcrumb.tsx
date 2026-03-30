'use client';

import { usePathname } from 'next/navigation';
import { ChevronRight, Home } from 'lucide-react';
import Link from 'next/link';

const SEGMENT_LABELS: Record<string, string> = {
  user: 'Users',
  game: 'Games',
  operation: 'Operations',
  finance: 'Finance',
  report: 'Reports',
  system: 'System',
  list: 'List',
  insights: 'Insights',
  wallets: 'Wallets',
  'login-logs': 'Login Logs',
  tables: 'Tables',
  rounds: 'Rounds',
  board: 'Board',
  'control-room': 'Control Room',
  'result-adjustment': 'Result Adjustment',
  'bet-options': 'Bet Options',
  'user-bets': 'User Bets',
  'dice-recognition-logs': 'Dice Recognition',
  announcements: 'Announcements',
  terms: 'Terms',
  banners: 'Banners',
  'customer-service': 'Customer Service',
  deposit: 'Deposits',
  withdraw: 'Withdrawals',
  'wallet-adjustments': 'Wallet Adjustments',
  'payment-gateways': 'Payment Gateways',
  'new-users': 'New Users',
  deposits: 'Deposits',
  withdrawals: 'Withdrawals',
  bets: 'Bets',
  'platform-pnl': 'Platform P&L',
  roles: 'Roles',
  admins: 'Admins',
  'admin-log': 'Admin Log',
  config: 'Config',
};

export function Breadcrumb() {
  const pathname = usePathname();
  const segments = pathname.split('/').filter(Boolean);

  if (segments.length === 0) return null;

  return (
    <nav className="flex items-center gap-1 text-sm text-muted-foreground">
      <Link href="/" className="hover:text-foreground">
        <Home className="h-3.5 w-3.5" />
      </Link>
      {segments.map((seg, i) => {
        const href = '/' + segments.slice(0, i + 1).join('/');
        const label = SEGMENT_LABELS[seg] ?? seg;
        const isLast = i === segments.length - 1;
        return (
          <span key={href} className="flex items-center gap-1">
            <ChevronRight className="h-3 w-3" />
            {isLast ? (
              <span className="font-medium text-foreground">{label}</span>
            ) : (
              <Link href={href} className="hover:text-foreground">
                {label}
              </Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}
