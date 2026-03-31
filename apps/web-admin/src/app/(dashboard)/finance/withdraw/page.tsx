'use client';

import { useState, useEffect, useCallback } from 'react';
import { useApiQuery, usePagination } from '@lk68/ui';
import dayjs from 'dayjs';
import { walletApi } from '@/lib/api';
import {
  DataTable,
  Column,
  PageHeader,
  SearchBar,
  StatusBadge,
  Pagination,
  DateRangePicker,
} from '@/components/ui';
import { WithdrawReviewDialog } from './_components/withdraw-review-dialog';

interface WithdrawRow {
  id: number;
  order_no: string;
  user_id: number;
  username: string;
  amount: number;
  bank_name: string;
  bank_account: string;
  status: string;
  remark: string;
  created_at: string;
  [key: string]: unknown;
}

interface PaginatedWithdrawals {
  list: WithdrawRow[];
  total: number;
}

const statusVariantMap: Record<string, 'default' | 'info' | 'warning' | 'success' | 'danger'> = {
  pending: 'warning',
  completed: 'success',
  failed: 'danger',
  cancelled: 'default',
};

export default function WithdrawalsPage() {
  const pagination = usePagination(10);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [dateRange, setDateRange] = useState<{ startDate?: string; endDate?: string }>({});
  const [reviewOrder, setReviewOrder] = useState<WithdrawRow | null>(null);

  const { data, isLoading, refetch } = useApiQuery(
    () =>
      walletApi.getWithdrawOrders({
        page: pagination.page,
        limit: pagination.limit,
        ...filters,
        start_date: dateRange.startDate,
        end_date: dateRange.endDate,
      }) as unknown as Promise<PaginatedWithdrawals>,
    [pagination.page, pagination.limit, filters, dateRange],
  );

  useEffect(() => {
    if (data) pagination.setTotal(data.total);
  }, [data, pagination.setTotal]);

  const handleSearch = useCallback((f: Record<string, string>) => {
    setFilters(f);
  }, []);

  const handleDateChange = useCallback((range: { startDate: string; endDate: string }) => {
    setDateRange(range);
  }, []);

  const columns: Column<WithdrawRow>[] = [
    { key: 'id', header: 'ID', width: '60px' },
    { key: 'order_no', header: 'Order No' },
    { key: 'user_id', header: 'User ID', width: '80px' },
    { key: 'username', header: 'Username' },
    {
      key: 'amount',
      header: 'Amount',
      align: 'right',
      render: (v) => Number(v || 0).toLocaleString(),
    },
    { key: 'bank_name', header: 'Bank' },
    { key: 'bank_account', header: 'Account' },
    {
      key: 'status',
      header: 'Status',
      render: (v) => <StatusBadge status={v as string} variantMap={statusVariantMap} />,
    },
    { key: 'remark', header: 'Remark', render: (v) => (v as string) || '-' },
    {
      key: 'created_at',
      header: 'Created',
      render: (v) => (v ? dayjs(v as string).format('YYYY-MM-DD HH:mm') : '-'),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_v, row) =>
        row.status === 'pending' ? (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setReviewOrder(row);
            }}
            className="px-2 py-1 text-xs rounded bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Review
          </button>
        ) : null,
    },
  ];

  return (
    <div className="p-6 space-y-4">
      <PageHeader title="Withdrawal Orders" description="Review and process withdrawal requests" />

      <SearchBar
        fields={[
          { key: 'order_no', label: 'Order No', placeholder: 'Order No' },
          {
            key: 'status',
            label: 'Status',
            type: 'select',
            options: [
              { value: 'pending', label: 'Pending' },
              { value: 'completed', label: 'Completed' },
              { value: 'failed', label: 'Failed' },
              { value: 'cancelled', label: 'Cancelled' },
            ],
          },
        ]}
        onSearch={handleSearch}
        onReset={() => setFilters({})}
      />

      <DateRangePicker onChange={handleDateChange} />

      <DataTable
        columns={columns}
        data={data?.list ?? []}
        isLoading={isLoading}
        rowKey={(row) => row.id}
      />

      <Pagination pagination={pagination} />

      <WithdrawReviewDialog
        open={reviewOrder !== null}
        order={reviewOrder}
        onClose={() => setReviewOrder(null)}
        onSuccess={() => {
          setReviewOrder(null);
          refetch();
        }}
      />
    </div>
  );
}
