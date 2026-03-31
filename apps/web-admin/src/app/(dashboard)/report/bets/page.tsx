'use client';

import { Column } from '@/components/ui';
import { reportApi } from '@/lib/api';
import { ReportPageLayout } from '../_components/report-page-layout';

interface BetReportRow {
  date: string;
  total_bets: number;
  total_amount: number;
  total_payout: number;
  [key: string]: unknown;
}

const columns: Column<BetReportRow>[] = [
  { key: 'date', header: 'Date' },
  {
    key: 'total_bets',
    header: 'Total Bets',
    align: 'right',
    render: (v) => Number(v || 0).toLocaleString(),
  },
  {
    key: 'total_amount',
    header: 'Total Amount',
    align: 'right',
    render: (v) => Number(v || 0).toLocaleString(),
  },
  {
    key: 'total_payout',
    header: 'Total Payout',
    align: 'right',
    render: (v) => Number(v || 0).toLocaleString(),
  },
];

export default function BetsReportPage() {
  return (
    <ReportPageLayout<BetReportRow>
      title="Bets Report"
      description="Betting activity analytics"
      fetchData={(range) =>
        reportApi.getBets({
          start_date: range.startDate,
          end_date: range.endDate,
        }) as unknown as Promise<BetReportRow[]>
      }
      chartType="bar"
      dataKey="total_amount"
      color="#8b5cf6"
      columns={columns}
    />
  );
}
