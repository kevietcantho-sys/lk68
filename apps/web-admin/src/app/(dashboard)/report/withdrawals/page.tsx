'use client';

import { Column } from '@/components/ui';
import { reportApi } from '@/lib/api';
import { ReportPageLayout } from '../_components/report-page-layout';

interface WithdrawalReportRow {
  date: string;
  count: number;
  total_amount: number;
  [key: string]: unknown;
}

const columns: Column<WithdrawalReportRow>[] = [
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

export default function WithdrawalsReportPage() {
  return (
    <ReportPageLayout<WithdrawalReportRow>
      title="Withdrawals Report"
      description="Withdrawal transaction analytics"
      fetchData={(range) =>
        reportApi.getWithdrawals({
          start_date: range.startDate,
          end_date: range.endDate,
        }) as unknown as Promise<WithdrawalReportRow[]>
      }
      chartType="bar"
      dataKey="total_amount"
      color="#f59e0b"
      columns={columns}
    />
  );
}
