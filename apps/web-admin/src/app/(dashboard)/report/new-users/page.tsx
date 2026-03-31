'use client';

import { Column } from '@/components/ui';
import { reportApi } from '@/lib/api';
import { ReportPageLayout } from '../_components/report-page-layout';

interface NewUserRow {
  date: string;
  count: number;
  [key: string]: unknown;
}

const columns: Column<NewUserRow>[] = [
  { key: 'date', header: 'Date' },
  {
    key: 'count',
    header: 'New Users',
    align: 'right',
    render: (v) => Number(v || 0).toLocaleString(),
  },
];

export default function NewUsersReportPage() {
  return (
    <ReportPageLayout<NewUserRow>
      title="New Users Report"
      description="User registration analytics"
      fetchData={(range) =>
        reportApi.getNewUsers({
          start_date: range.startDate,
          end_date: range.endDate,
        }) as unknown as Promise<NewUserRow[]>
      }
      chartType="bar"
      dataKey="count"
      color="#0ea5e9"
      columns={columns}
    />
  );
}
