'use client';

import { useState, useEffect, useCallback } from 'react';
import dayjs from 'dayjs';
import { useApiQuery, usePagination } from '@lk68/ui';
import { usersApi } from '@/lib/api';
import { PageHeader, SearchBar, DataTable, Pagination, StatusBadge } from '@/components/ui';
import type { Column } from '@/components/ui';

interface LoginLogRow extends Record<string, unknown> {
  id: number;
  account: string;
  status: string;
  ip_address: string;
  user_agent: string;
  created_at: string;
}

interface PaginatedLogs {
  list: LoginLogRow[];
  total: number;
  page: number;
  limit: number;
}

const searchFields = [
  { key: 'account', label: 'Account', placeholder: 'Search account' },
  {
    key: 'status',
    label: 'Status',
    type: 'select' as const,
    options: [
      { value: 'success', label: 'Success' },
      { value: 'failed', label: 'Failed' },
    ],
  },
  { key: 'ip_address', label: 'IP Address', placeholder: 'Search IP' },
];

export default function UserLoginLogsPage() {
  const pagination = usePagination(10);
  const [filters, setFilters] = useState<Record<string, string>>({});

  const { data, isLoading } = useApiQuery<PaginatedLogs>(
    () =>
      usersApi.getLoginLogs({
        page: pagination.page,
        limit: pagination.limit,
        ...filters,
      }) as unknown as Promise<PaginatedLogs>,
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

  const columns: Column<LoginLogRow>[] = [
    { key: 'id', header: 'ID', width: '60px' },
    { key: 'account', header: 'Account' },
    {
      key: 'status',
      header: 'Status',
      render: (val) => (
        <StatusBadge
          status={val as string}
          variantMap={{ success: 'success', failed: 'danger' }}
        />
      ),
    },
    { key: 'ip_address', header: 'IP Address' },
    {
      key: 'user_agent',
      header: 'User Agent',
      render: (val) => (
        <span className="max-w-[200px] truncate inline-block" title={val as string}>
          {val as string || '-'}
        </span>
      ),
    },
    {
      key: 'created_at',
      header: 'Created',
      render: (val) => dayjs(val as string).format('YYYY-MM-DD HH:mm:ss'),
    },
  ];

  return (
    <div className="p-6 space-y-4">
      <PageHeader title="Login Logs" description="User login activity and history" />

      <SearchBar fields={searchFields} onSearch={handleSearch} onReset={handleReset} />

      <div className="bg-card rounded-lg border border-border">
        <DataTable<LoginLogRow>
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
