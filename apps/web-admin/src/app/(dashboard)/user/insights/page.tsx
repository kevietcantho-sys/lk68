'use client';

import { useState, useEffect, useCallback } from 'react';
import { useApiQuery, usePagination } from '@lk68/ui';
import { usersApi } from '@/lib/api';
import { PageHeader, SearchBar, DataTable, Pagination } from '@/components/ui';
import type { Column } from '@/components/ui';

interface InsightRow extends Record<string, unknown> {
  id: number;
  username: string;
  total_deposit: number;
  total_withdraw: number;
  total_bet: number;
  total_win: number;
  pnl: number;
  last_login: string;
}

interface PaginatedInsights {
  list: InsightRow[];
  total: number;
  page: number;
  limit: number;
}

const searchFields = [
  { key: 'username', label: 'Username', placeholder: 'Search username' },
];

export default function UserInsightsPage() {
  const pagination = usePagination(20);
  const [filters, setFilters] = useState<Record<string, string>>({});

  const { data, isLoading } = useApiQuery<PaginatedInsights>(
    () =>
      usersApi.getList({
        page: pagination.page,
        limit: pagination.limit,
        ...filters,
      }) as unknown as Promise<PaginatedInsights>,
    [pagination.page, pagination.limit, filters],
  );

  useEffect(() => {
    if (data) pagination.setTotal(data.total);
  }, [data, pagination.setTotal]);

  const handleSearch = useCallback((f: Record<string, string>) => {
    setFilters(f);
    pagination.setPage(1);
  }, [pagination]);

  const handleReset = useCallback(() => {
    setFilters({});
    pagination.setPage(1);
  }, [pagination]);

  const columns: Column<InsightRow>[] = [
    { key: 'username', header: 'Username' },
    {
      key: 'total_deposit',
      header: 'Total Deposit',
      align: 'right',
      render: (val) => formatNum(val as number),
    },
    {
      key: 'total_withdraw',
      header: 'Total Withdraw',
      align: 'right',
      render: (val) => formatNum(val as number),
    },
    {
      key: 'total_bet',
      header: 'Total Bet',
      align: 'right',
      render: (val) => formatNum(val as number),
    },
    {
      key: 'total_win',
      header: 'Total Win',
      align: 'right',
      render: (val) => formatNum(val as number),
    },
    {
      key: 'pnl',
      header: 'P&L',
      align: 'right',
      render: (val) => {
        const n = val as number;
        return (
          <span className={n >= 0 ? 'text-emerald-600' : 'text-red-500'}>
            {formatNum(n)}
          </span>
        );
      },
    },
    {
      key: 'last_login',
      header: 'Last Login',
      render: (val) => (val ? String(val) : '-'),
    },
  ];

  return (
    <div className="p-6 space-y-4">
      <PageHeader title="User Insights" description="User behavior analytics and insights" />

      <SearchBar fields={searchFields} onSearch={handleSearch} onReset={handleReset} />

      <div className="bg-card rounded-lg border border-border">
        <DataTable<InsightRow>
          columns={columns}
          data={data?.list ?? []}
          isLoading={isLoading}
          rowKey={(row) => row.id}
        />
        <Pagination pagination={pagination} />
      </div>
    </div>
  );
}

function formatNum(value?: number): string {
  if (value == null) return '0.00';
  return new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
}
