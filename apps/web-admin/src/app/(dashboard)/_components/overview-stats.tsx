'use client';

import { Users, ArrowDownToLine, ArrowUpFromLine, MonitorPlay, UserCheck, DollarSign } from 'lucide-react';
import { StatCard } from '@/components/ui/stat-card';
import { useApiQuery } from '@lk68/ui';
import { dashboardApi } from '@/lib/api';

interface OverviewData {
  total_users?: number;
  deposits_today?: number;
  withdrawals_today?: number;
  active_tables?: number;
  online_users?: number;
  daily_pnl?: number;
}

export function OverviewStats() {
  const { data, isLoading } = useApiQuery<OverviewData>(
    () => dashboardApi.getOverview() as Promise<OverviewData>,
    [],
  );

  if (isLoading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="bg-card rounded-lg border border-border p-5 h-[120px] animate-pulse" />
        ))}
      </div>
    );
  }

  const stats = [
    { icon: <Users className="w-5 h-5" />, label: 'Total Users', value: data?.total_users ?? 0 },
    { icon: <ArrowDownToLine className="w-5 h-5" />, label: 'Deposits Today', value: formatCurrency(data?.deposits_today) },
    { icon: <ArrowUpFromLine className="w-5 h-5" />, label: 'Withdrawals Today', value: formatCurrency(data?.withdrawals_today) },
    { icon: <MonitorPlay className="w-5 h-5" />, label: 'Active Tables', value: data?.active_tables ?? 0 },
    { icon: <UserCheck className="w-5 h-5" />, label: 'Online Users', value: data?.online_users ?? 0 },
    {
      icon: <DollarSign className="w-5 h-5" />,
      label: 'Daily P&L',
      value: formatCurrency(data?.daily_pnl),
      trend: data?.daily_pnl != null ? { value: 0, isUp: data.daily_pnl >= 0 } : undefined,
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
      {stats.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>
  );
}

function formatCurrency(value?: number): string {
  if (value == null) return '$0';
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
}
