'use client';

import { Column } from '@/components/ui';
import { reportApi } from '@/lib/api';
import { ReportPageLayout } from '../_components/report-page-layout';

interface DepositReportRow {
  date: string;
  count: number;
  total_amount: number;
  [key: string]: unknown;
}

const columns: Column<DepositReportRow>[] = [
  { key: 'date', header: 'Date' },
  {
    key: 'count',
    header: 'Count',
    align: 'right',
    render: (v) => Number(v || 0).toLocaleString(),
  },
  {
    key: 'total_amount',
    header: 'Total Amount',
    align: 'right',
    render: (v) => Number(v || 0).toLocaleString(),
  },
];

export default function DepositsReportPage() {
  return (
    <ReportPageLayout<DepositReportRow>
      title="Deposits Report"
      description="Deposit transaction analytics"
      fetchData={(range) =>
        reportApi.getDeposits({
          start_date: range.startDate,
          end_date: range.endDate,
        }) as unknown as Promise<DepositReportRow[]>
      }
      chartType="bar"
      dataKey="total_amount"
      color="#22c55e"
      columns={columns}
    />
  );
}
