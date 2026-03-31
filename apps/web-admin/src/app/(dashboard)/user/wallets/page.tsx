'use client';

import { useState, useEffect, useCallback } from 'react';
import dayjs from 'dayjs';
import { useApiQuery, usePagination } from '@lk68/ui';
import { walletApi } from '@/lib/api';
import { PageHeader, SearchBar, DataTable, Pagination } from '@/components/ui';
import type { Column } from '@/components/ui';

interface WalletRow extends Record<string, unknown> {
  user_id: number;
  username: string;
  phone: string;
  balance: number;
  frozen_balance: number;
  created_at: string;
}

interface PaginatedWallets {
  list: WalletRow[];
  total: number;
  page: number;
  limit: number;
}

const searchFields = [
  { key: 'username', label: 'Username', placeholder: 'Search username' },
  { key: 'phone', label: 'Phone', placeholder: 'Search phone' },
];

export default function UserWalletsPage() {
  const pagination = usePagination(10);
  const [filters, setFilters] = useState<Record<string, string>>({});

  const { data, isLoading } = useApiQuery<PaginatedWallets>(
    () =>
      walletApi.getList({
        page: pagination.page,
        limit: pagination.limit,
        ...filters,
      }) as unknown as Promise<PaginatedWallets>,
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

  const columns: Column<WalletRow>[] = [
    { key: 'user_id', header: 'User ID', width: '80px' },
    { key: 'username', header: 'Username' },
    { key: 'phone', header: 'Phone' },
    {
      key: 'balance',
      header: 'Balance',
      align: 'right',
      render: (val) => formatCurrency(val as number),
    },
    {
      key: 'frozen_balance',
      header: 'Frozen Balance',
      align: 'right',
      render: (val) => formatCurrency(val as number),
    },
    {
      key: 'created_at',
      header: 'Created',
      render: (val) => dayjs(val as string).format('YYYY-MM-DD HH:mm'),
    },
  ];

  return (
    <div className="p-6 space-y-4">
      <PageHeader title="User Wallets" description="View and manage user wallet balances" />

      <SearchBar fields={searchFields} onSearch={handleSearch} onReset={handleReset} />

      <div className="bg-card rounded-lg border border-border">
        <DataTable<WalletRow>
          columns={columns}
          data={data?.list ?? []}
          isLoading={isLoading}
          rowKey={(row) => row.user_id}
        />
        <Pagination pagination={pagination} />
      </div>
    </div>
  );
}

function formatCurrency(value?: number): string {
  if (value == null) return '$0.00';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(value);
}
