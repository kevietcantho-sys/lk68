'use client';

import { Column } from '@/components/ui';
import { reportApi } from '@/lib/api';
import { ReportPageLayout } from '../_components/report-page-layout';

interface PnlReportRow {
  date: string;
  total_deposit: number;
  total_withdraw: number;
  total_bet: number;
  total_payout: number;
  pnl: number;
  [key: string]: unknown;
}

const columns: Column<PnlReportRow>[] = [
  { key: 'date', header: 'Date' },
  {
    key: 'total_deposit',
    header: 'Deposits',
    align: 'right',
    render: (v) => Number(v || 0).toLocaleString(),
  },
  {
    key: 'total_withdraw',
    header: 'Withdrawals',
    align: 'right',
    render: (v) => Number(v || 0).toLocaleString(),
  },
  {
    key: 'total_bet',
    header: 'Bets',
    align: 'right',
    render: (v) => Number(v || 0).toLocaleString(),
  },
  {
    key: 'total_payout',
    header: 'Payouts',
    align: 'right',
    render: (v) => Number(v || 0).toLocaleString(),
  },
  {
    key: 'pnl',
    header: 'P&L',
    align: 'right',
    render: (v) => {
      const num = Number(v || 0);
      return (
        <span className={num >= 0 ? 'text-green-500' : 'text-red-500'}>
          {num.toLocaleString()}
        </span>
      );
    },
  },
];

export default function PlatformPnlReportPage() {
  return (
    <ReportPageLayout<PnlReportRow>
      title="Platform P&L"
      description="Platform profit and loss analytics"
      fetchData={(range) =>
        reportApi.getPlatformPnl({
          start_date: range.startDate,
          end_date: range.endDate,
        }) as unknown as Promise<PnlReportRow[]>
      }
      chartType="line"
      dataKey="pnl"
      color="#0ea5e9"
      columns={columns}
    />
  );
}
