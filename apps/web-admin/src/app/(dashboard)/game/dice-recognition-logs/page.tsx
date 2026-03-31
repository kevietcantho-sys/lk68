'use client';

import { useState, useEffect } from 'react';
import { useApiQuery, usePagination } from '@lk68/ui';
import dayjs from 'dayjs';
import { gameApi } from '@/lib/api';
import {
  DataTable,
  Column,
  PageHeader,
  StatusBadge,
  Pagination,
} from '@/components/ui';

interface DiceLogRow {
  id: number;
  round_number: string;
  recognized_values: string;
  confidence: number;
  status: string;
  created_at: string;
  [key: string]: unknown;
}

interface PaginatedLogs {
  list: DiceLogRow[];
  total: number;
}

export default function DiceRecognitionLogsPage() {
  const pagination = usePagination(10);

  const { data, isLoading } = useApiQuery(
    () =>
      gameApi.getDiceRecognitionLogs({
        page: pagination.page,
        limit: pagination.limit,
      }) as unknown as Promise<PaginatedLogs>,
    [pagination.page, pagination.limit],
  );

  useEffect(() => {
    if (data) pagination.setTotal(data.total);
  }, [data, pagination.setTotal]);

  const columns: Column<DiceLogRow>[] = [
    { key: 'id', header: 'ID', width: '60px' },
    { key: 'round_number', header: 'Round #' },
    { key: 'recognized_values', header: 'Recognized Values' },
    {
      key: 'confidence',
      header: 'Confidence',
      align: 'right',
      render: (v) => {
        const val = Number(v || 0);
        return `${(val * 100).toFixed(1)}%`;
      },
    },
    {
      key: 'status',
      header: 'Status',
      render: (v) => (
        <StatusBadge
          status={v as string}
          variantMap={{
            success: 'success',
            failed: 'danger',
            pending: 'default',
          }}
        />
      ),
    },
    {
      key: 'created_at',
      header: 'Created',
      render: (v) => (v ? dayjs(v as string).format('YYYY-MM-DD HH:mm:ss') : '-'),
    },
  ];

  return (
    <div className="p-6 space-y-4">
      <PageHeader
        title="Dice Recognition Logs"
        description="AI dice recognition results and accuracy logs"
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
