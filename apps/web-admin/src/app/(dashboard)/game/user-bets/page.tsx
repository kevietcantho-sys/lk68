'use client';

import { useState, useEffect, useCallback } from 'react';
import { useApiQuery, usePagination } from '@lk68/ui';
import dayjs from 'dayjs';
import { gameApi } from '@/lib/api';
import {
  DataTable,
  Column,
  PageHeader,
  SearchBar,
  StatusBadge,
  Pagination,
} from '@/components/ui';

interface UserBetRow {
  id: number;
  user_id: number;
  username: string;
  table_name: string;
  round_number: string;
  bet_option_name: string;
  amount: number;
  odds: number;
  win_amount: number;
  status: string;
  created_at: string;
  [key: string]: unknown;
}

interface PaginatedBets {
  list: UserBetRow[];
  total: number;
}

const statusVariantMap: Record<string, 'default' | 'success' | 'danger' | 'warning' | 'info'> = {
  pending: 'default',
  win: 'success',
  lose: 'danger',
  cancelled: 'warning',
  refund: 'info',
};

export default function UserBetsPage() {
  const pagination = usePagination(10);
  const [filters, setFilters] = useState<Record<string, string>>({});

  const { data, isLoading } = useApiQuery(
    () =>
      gameApi.getUserBets({
        page: pagination.page,
        limit: pagination.limit,
        ...filters,
      }) as unknown as Promise<PaginatedBets>,
    [pagination.page, pagination.limit, filters],
  );

  useEffect(() => {
    if (data) pagination.setTotal(data.total);
  }, [data, pagination.setTotal]);

  const handleSearch = useCallback((f: Record<string, string>) => {
    setFilters(f);
  }, []);

  const columns: Column<UserBetRow>[] = [
    { key: 'id', header: 'ID', width: '60px' },
    { key: 'user_id', header: 'User ID', width: '80px' },
    { key: 'username', header: 'Username' },
    { key: 'table_name', header: 'Table' },
    { key: 'round_number', header: 'Round #' },
    { key: 'bet_option_name', header: 'Bet Option' },
    {
      key: 'amount',
      header: 'Amount',
      align: 'right',
      render: (v) => Number(v || 0).toLocaleString(),
    },
    {
      key: 'odds',
      header: 'Odds',
      align: 'right',
      render: (v) => Number(v || 0).toFixed(2),
    },
    {
      key: 'win_amount',
      header: 'Win Amount',
      align: 'right',
      render: (v) => Number(v || 0).toLocaleString(),
    },
    {
      key: 'status',
      header: 'Status',
      render: (v) => (
        <StatusBadge status={v as string} variantMap={statusVariantMap} />
      ),
    },
    {
      key: 'created_at',
      header: 'Created',
      render: (v) => (v ? dayjs(v as string).format('YYYY-MM-DD HH:mm') : '-'),
    },
  ];

  return (
    <div className="p-6 space-y-4">
      <PageHeader
        title="User Bets"
        description="Browse and audit user bet history"
      />

      <SearchBar
        fields={[
          { key: 'userId', label: 'User ID', placeholder: 'User ID' },
          { key: 'tableName', label: 'Table', placeholder: 'Table name' },
          { key: 'roundNumber', label: 'Round #', placeholder: 'Round number' },
          {
            key: 'status',
            label: 'Status',
            type: 'select',
            options: [
              { value: 'pending', label: 'Pending' },
              { value: 'win', label: 'Win' },
              { value: 'lose', label: 'Lose' },
              { value: 'cancelled', label: 'Cancelled' },
              { value: 'refund', label: 'Refund' },
            ],
          },
        ]}
        onSearch={handleSearch}
        onReset={() => setFilters({})}
      />

      <DataTable
        columns={columns}
        data={data?.list ?? []}
        isLoading={isLoading}
        rowKey={(row) => row.id}
      />

      <Pagination pagination={pagination} />
    </div>
  );
}
