'use client';

import { useState, useEffect, useCallback } from 'react';
import dayjs from 'dayjs';
import { useApiQuery, usePagination } from '@lk68/ui';
import { logApi } from '@/lib/api';
import {
  PageHeader,
  SearchBar,
  DataTable,
  Pagination,
  StatusBadge,
  DateRangePicker,
} from '@/components/ui';
import type { Column } from '@/components/ui';

interface LogRow extends Record<string, unknown> {
  id: number;
  title: string;
  admin_username: string;
  request_method: string;
  request_url: string;
  request_data: string;
  ip: string;
  created_at: string;
}

interface PaginatedLogs {
  list: LogRow[];
  total: number;
}

const methodVariantMap: Record<string, 'success' | 'warning' | 'danger' | 'default'> = {
  GET: 'success',
  POST: 'warning',
  PUT: 'default',
  DELETE: 'danger',
};

export default function AdminLogPage() {
  const pagination = usePagination(20);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [dateRange, setDateRange] = useState<{ startDate: string; endDate: string } | null>(null);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const { data, isLoading } = useApiQuery<PaginatedLogs>(
    () =>
      logApi.getList({
        page: pagination.page,
        limit: pagination.limit,
        ...filters,
        ...(dateRange ? { start_date: dateRange.startDate, end_date: dateRange.endDate } : {}),
      }) as unknown as Promise<PaginatedLogs>,
    [pagination.page, pagination.limit, filters, dateRange],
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
    setDateRange(null);
    pagination.setPage(1);
  }, [pagination]);

  const handleDateChange = useCallback((range: { startDate: string; endDate: string }) => {
    setDateRange(range);
    pagination.setPage(1);
  }, [pagination]);

  const formatJson = (raw: string): string => {
    try {
      return JSON.stringify(JSON.parse(raw), null, 2);
    } catch {
      return raw || '-';
    }
  };

  const columns: Column<LogRow>[] = [
    { key: 'id', header: 'ID', width: '60px' },
    { key: 'title', header: 'Title' },
    { key: 'admin_username', header: 'Admin', width: '120px' },
    {
      key: 'request_method',
      header: 'Method',
      width: '80px',
      render: (val) => (
        <StatusBadge status={val as string} variantMap={methodVariantMap} />
      ),
    },
    {
      key: 'request_url',
      header: 'URL',
      render: (val) => (
        <span className="text-xs font-mono truncate max-w-[200px] block">
          {val as string}
        </span>
      ),
    },
    { key: 'ip', header: 'IP', width: '120px' },
    {
      key: 'created_at',
      header: 'Time',
      render: (val) => (val ? dayjs(val as string).format('YYYY-MM-DD HH:mm:ss') : '-'),
    },
    {
      key: 'actions',
      header: '',
      width: '60px',
      render: (_val, row) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setExpandedId(expandedId === row.id ? null : row.id);
          }}
          className="px-2 py-1 text-xs rounded border border-input hover:bg-muted"
        >
          {expandedId === row.id ? 'Hide' : 'View'}
        </button>
      ),
    },
  ];

  return (
    <div className="p-6 space-y-4">
      <PageHeader title="Admin Log" description="Admin activity audit trail" />

      <SearchBar
        fields={[
          { key: 'title', label: 'Title', placeholder: 'Search title' },
          { key: 'admin_username', label: 'Admin', placeholder: 'Search admin' },
          {
            key: 'request_method',
            label: 'Method',
            type: 'select',
            options: [
              { value: 'GET', label: 'GET' },
              { value: 'POST', label: 'POST' },
              { value: 'PUT', label: 'PUT' },
              { value: 'DELETE', label: 'DELETE' },
            ],
          },
          { key: 'request_url', label: 'URL', placeholder: 'Search URL' },
        ]}
        onSearch={handleSearch}
        onReset={handleReset}
      />

      <DateRangePicker onChange={handleDateChange} />

      <div className="bg-card rounded-lg border border-border">
        <DataTable<LogRow>
          columns={columns}
          data={data?.list ?? []}
          isLoading={isLoading}
          rowKey={(row) => row.id}
          onRowClick={(row) => setExpandedId(expandedId === row.id ? null : row.id)}
          renderExpandedRow={
            expandedId
              ? (row) =>
                  row.id === expandedId ? (
                    <div className="p-4 bg-muted/30">
                      <p className="text-xs font-medium mb-1 text-muted-foreground">
                        Request Data:
                      </p>
                      <pre className="text-xs font-mono bg-background border border-border rounded p-3 overflow-x-auto max-h-[300px] whitespace-pre-wrap">
                        {formatJson(row.request_data)}
                      </pre>
                    </div>
                  ) : null
              : undefined
          }
        />
        <Pagination pagination={pagination} />
      </div>
    </div>
  );
}
