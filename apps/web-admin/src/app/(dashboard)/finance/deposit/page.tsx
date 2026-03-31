'use client';

import { useState, useEffect, useCallback } from 'react';
import { Pencil } from 'lucide-react';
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
import { DepositRemarkDialog } from './_components/deposit-remark-dialog';

interface DepositRow {
  id: number;
  order_no: string;
  user_id: number;
  username: string;
  amount: number;
  status: string;
  payment_gateway: string;
  remark: string;
  created_at: string;
  [key: string]: unknown;
}

interface PaginatedDeposits {
  list: DepositRow[];
  total: number;
}

const statusVariantMap: Record<string, 'default' | 'info' | 'warning' | 'success' | 'danger'> = {
  pending: 'warning',
  completed: 'success',
  failed: 'danger',
  cancelled: 'default',
};

export default function DepositsPage() {
  const pagination = usePagination(10);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [dateRange, setDateRange] = useState<{ startDate?: string; endDate?: string }>({});
  const [remarkTarget, setRemarkTarget] = useState<{ id: number; remark: string } | null>(null);

  const { data, isLoading, refetch } = useApiQuery(
    () =>
      walletApi.getDepositOrders({
        page: pagination.page,
        limit: pagination.limit,
        ...filters,
        start_date: dateRange.startDate,
        end_date: dateRange.endDate,
      }) as unknown as Promise<PaginatedDeposits>,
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

  const columns: Column<DepositRow>[] = [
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
    {
      key: 'status',
      header: 'Status',
      render: (v) => <StatusBadge status={v as string} variantMap={statusVariantMap} />,
    },
    { key: 'payment_gateway', header: 'Gateway' },
    { key: 'remark', header: 'Remark', render: (v) => (v as string) || '-' },
    {
      key: 'created_at',
      header: 'Created',
      render: (v) => (v ? dayjs(v as string).format('YYYY-MM-DD HH:mm') : '-'),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_v, row) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setRemarkTarget({ id: row.id, remark: row.remark || '' });
          }}
          className="p-1.5 rounded hover:bg-muted"
          title="Edit Remark"
        >
          <Pencil className="w-3.5 h-3.5" />
        </button>
      ),
    },
  ];

  return (
    <div className="p-6 space-y-4">
      <PageHeader title="Deposit Orders" description="Review and process deposit orders" />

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

      <DepositRemarkDialog
        open={remarkTarget !== null}
        orderId={remarkTarget?.id ?? null}
        currentRemark={remarkTarget?.remark ?? ''}
        onClose={() => setRemarkTarget(null)}
        onSuccess={() => {
          setRemarkTarget(null);
          refetch();
        }}
      />
    </div>
  );
}
