'use client';

import { useState, useEffect, useCallback } from 'react';
import dayjs from 'dayjs';
import toast from 'react-hot-toast';
import { useApiQuery, usePagination } from '@lk68/ui';
import { configApi } from '@/lib/api';
import {
  PageHeader,
  SearchBar,
  DataTable,
  Pagination,
} from '@/components/ui';
import type { Column } from '@/components/ui';

interface ConfigRow extends Record<string, unknown> {
  id: number;
  key: string;
  value: string;
  remark: string;
  updated_at: string;
}

interface PaginatedConfig {
  list: ConfigRow[];
  total: number;
}

export default function SystemConfigPage() {
  const pagination = usePagination(20);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [editingCell, setEditingCell] = useState<{
    id: number;
    field: 'value' | 'remark';
  } | null>(null);
  const [editValue, setEditValue] = useState('');

  const { data, isLoading, refetch } = useApiQuery<PaginatedConfig>(
    () =>
      configApi.getList({
        page: pagination.page,
        limit: pagination.limit,
        ...filters,
      }) as unknown as Promise<PaginatedConfig>,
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

  const startEdit = (row: ConfigRow, field: 'value' | 'remark') => {
    setEditingCell({ id: row.id, field });
    setEditValue(row[field] || '');
  };

  const saveEdit = useCallback(
    async (row: ConfigRow) => {
      if (!editingCell) return;
      const newVal = editValue;
      const field = editingCell.field;

      if (newVal === row[field]) {
        setEditingCell(null);
        return;
      }

      try {
        await configApi.save({
          id: row.id,
          value: field === 'value' ? newVal : row.value,
          remark: field === 'remark' ? newVal : row.remark,
        } as Parameters<typeof configApi.save>[0]);
        toast.success('Config updated');
        refetch();
      } catch {
        toast.error('Failed to update config');
      }
      setEditingCell(null);
    },
    [editingCell, editValue, refetch],
  );

  const columns: Column<ConfigRow>[] = [
    { key: 'id', header: 'ID', width: '60px' },
    {
      key: 'key',
      header: 'Key',
      render: (val) => (
        <span className="font-mono text-xs">{val as string}</span>
      ),
    },
    {
      key: 'value',
      header: 'Value',
      render: (val, row) => {
        if (editingCell?.id === row.id && editingCell.field === 'value') {
          return (
            <input
              type="text"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={() => saveEdit(row)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') saveEdit(row);
                if (e.key === 'Escape') setEditingCell(null);
              }}
              className="h-7 px-2 text-xs rounded border border-primary bg-background w-full"
              autoFocus
              onClick={(e) => e.stopPropagation()}
            />
          );
        }
        return (
          <span
            onClick={(e) => {
              e.stopPropagation();
              startEdit(row, 'value');
            }}
            className="cursor-pointer hover:bg-muted/50 px-1 py-0.5 rounded text-xs block truncate max-w-[200px]"
            title="Click to edit"
          >
            {(val as string) || '-'}
          </span>
        );
      },
    },
    {
      key: 'remark',
      header: 'Remark',
      render: (val, row) => {
        if (editingCell?.id === row.id && editingCell.field === 'remark') {
          return (
            <input
              type="text"
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              onBlur={() => saveEdit(row)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') saveEdit(row);
                if (e.key === 'Escape') setEditingCell(null);
              }}
              className="h-7 px-2 text-xs rounded border border-primary bg-background w-full"
              autoFocus
              onClick={(e) => e.stopPropagation()}
            />
          );
        }
        return (
          <span
            onClick={(e) => {
              e.stopPropagation();
              startEdit(row, 'remark');
            }}
            className="cursor-pointer hover:bg-muted/50 px-1 py-0.5 rounded text-xs block truncate max-w-[200px] text-muted-foreground"
            title="Click to edit"
          >
            {(val as string) || '-'}
          </span>
        );
      },
    },
    {
      key: 'updated_at',
      header: 'Updated',
      render: (val) => (val ? dayjs(val as string).format('YYYY-MM-DD HH:mm') : '-'),
    },
  ];

  return (
    <div className="p-6 space-y-4">
      <PageHeader
        title="System Configuration"
        description="Platform configuration settings"
      />

      <SearchBar
        fields={[{ key: 'keyword', label: 'Keyword', placeholder: 'Search key or value' }]}
        onSearch={handleSearch}
        onReset={handleReset}
      />

      <div className="bg-card rounded-lg border border-border">
        <DataTable<ConfigRow>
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
