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

interface AdjustmentRow {
  id: number;
  round_number: string;
  table_name: string;
  old_result: string;
  new_result: string;
  status: string;
  admin_username: string;
  created_at: string;
  [key: string]: unknown;
}

interface PaginatedAdjustments {
  list: AdjustmentRow[];
  total: number;
}

const statusVariantMap: Record<string, 'default' | 'info' | 'warning' | 'success' | 'danger'> = {
  pending: 'warning',
  completed: 'success',
};

export default function ResultAdjustmentPage() {
  const pagination = usePagination(10);
  const [filters, setFilters] = useState<Record<string, string>>({});

  const { data, isLoading } = useApiQuery(
    () =>
      gameApi.getResultAdjustments({
        page: pagination.page,
        limit: pagination.limit,
        ...filters,
      }) as unknown as Promise<PaginatedAdjustments>,
    [pagination.page, pagination.limit, filters],
  );

  useEffect(() => {
    if (data) pagination.setTotal(data.total);
  }, [data, pagination.setTotal]);

  const handleSearch = useCallback((f: Record<string, string>) => {
    setFilters(f);
  }, []);

  const columns: Column<AdjustmentRow>[] = [
    { key: 'id', header: 'ID', width: '60px' },
    { key: 'round_number', header: 'Round #' },
    { key: 'table_name', header: 'Table' },
    { key: 'old_result', header: 'Old Result' },
    { key: 'new_result', header: 'New Result' },
    {
      key: 'status',
      header: 'Status',
      render: (v) => (
        <StatusBadge status={v as string} variantMap={statusVariantMap} />
      ),
    },
    { key: 'admin_username', header: 'Admin' },
    {
      key: 'created_at',
      header: 'Created',
      render: (v) => (v ? dayjs(v as string).format('YYYY-MM-DD HH:mm') : '-'),
    },
  ];

  return (
    <div className="p-6 space-y-4">
      <PageHeader
        title="Result Adjustments"
        description="View result adjustment history"
      />

      <SearchBar
        fields={[
          { key: 'tableId', label: 'Table ID', placeholder: 'Table ID' },
          {
            key: 'roundNumber',
            label: 'Round #',
            placeholder: 'Round number',
          },
          {
            key: 'status',
            label: 'Status',
            type: 'select',
            options: [
              { value: 'pending', label: 'Pending' },
              { value: 'completed', label: 'Completed' },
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
