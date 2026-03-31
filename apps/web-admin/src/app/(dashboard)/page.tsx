'use client';

import { PageHeader } from '@/components/ui/page-header';
import { OverviewStats } from './_components/overview-stats';
import { PnlChart } from './_components/pnl-chart';
import { OnlineUsersChart } from './_components/online-users-chart';

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6">
      <PageHeader title="Dashboard" description="Overview and analytics" />
      <OverviewStats />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PnlChart />
        <OnlineUsersChart />
      </div>
    </div>
  );
}
