'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Plus } from 'lucide-react';
import dayjs from 'dayjs';
import toast from 'react-hot-toast';
import { useApiQuery, usePagination } from '@lk68/ui';
import { announcementApi } from '@/lib/api';
import {
  PageHeader,
  SearchBar,
  DataTable,
  Pagination,
  StatusBadge,
  ConfirmDialog,
} from '@/components/ui';
import type { Column } from '@/components/ui';

interface AnnouncementRow extends Record<string, unknown> {
  id: number;
  status: number;
  type: number;
  priority: number;
  publish_time: string | null;
  created_at: string;
  translations?: Array<{ language: string; title: string; content: string }>;
}

interface PaginatedAnnouncements {
  list: AnnouncementRow[];
  total: number;
}

const typeLabels: Record<number, string> = {
  0: 'General',
  1: 'Urgent',
  2: 'Maintenance',
  3: 'Promotion',
};

const typeVariantMap: Record<string, 'default' | 'danger' | 'warning' | 'success'> = {
  General: 'default',
  Urgent: 'danger',
  Maintenance: 'warning',
  Promotion: 'success',
};

export default function AnnouncementsPage() {
  const router = useRouter();
  const pagination = usePagination(10);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [deleteTarget, setDeleteTarget] = useState<AnnouncementRow | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const { data, isLoading, refetch } = useApiQuery<PaginatedAnnouncements>(
    () =>
      announcementApi.getList({
        page: pagination.page,
        limit: pagination.limit,
        ...filters,
      }) as unknown as Promise<PaginatedAnnouncements>,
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

  const handleDelete = useCallback(async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      await announcementApi.remove(deleteTarget.id);
      toast.success('Announcement deleted');
      setDeleteTarget(null);
      refetch();
    } catch {
      toast.error('Failed to delete announcement');
    } finally {
      setDeleteLoading(false);
    }
  }, [deleteTarget, refetch]);

  const getTitle = (row: AnnouncementRow) => {
    const t = row.translations;
    if (t && t.length > 0) return t[0].title;
    return '-';
  };

  const columns: Column<AnnouncementRow>[] = [
    { key: 'id', header: 'ID', width: '60px' },
    {
      key: 'translations',
      header: 'Title',
      render: (_val, row) => (
        <span className="truncate max-w-[200px] block">{getTitle(row)}</span>
      ),
    },
    {
      key: 'type',
      header: 'Type',
      render: (val) => {
        const label = typeLabels[val as number] ?? 'Unknown';
        return <StatusBadge status={label} variantMap={typeVariantMap} />;
      },
    },
    { key: 'priority', header: 'Priority', width: '80px' },
    {
      key: 'status',
      header: 'Status',
      render: (val) => (
        <StatusBadge
          status={val === 1 ? 'Active' : 'Inactive'}
          variantMap={{ Active: 'success', Inactive: 'default' }}
        />
      ),
    },
    {
      key: 'publish_time',
      header: 'Publish Time',
      render: (val) => (val ? dayjs(val as string).format('YYYY-MM-DD HH:mm') : '-'),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_val, row) => (
        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => router.push(`/operation/announcements/edit?id=${row.id}`)}
            className="px-2.5 py-1 text-xs rounded border border-input hover:bg-muted"
          >
            Edit
          </button>
          <button
            onClick={() => setDeleteTarget(row)}
            className="px-2.5 py-1 text-xs rounded border border-destructive text-destructive hover:bg-destructive/10"
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6 space-y-4">
      <PageHeader
        title="Announcements"
        description="Manage system announcements"
        actions={
          <button
            onClick={() => router.push('/operation/announcements/edit')}
            className="h-9 px-4 text-sm rounded bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        }
      />

      <SearchBar
        fields={[
          {
            key: 'status',
            label: 'Status',
            type: 'select',
            options: [
              { value: '0', label: 'Inactive' },
              { value: '1', label: 'Active' },
            ],
          },
          {
            key: 'type',
            label: 'Type',
            type: 'select',
            options: [
              { value: '0', label: 'General' },
              { value: '1', label: 'Urgent' },
              { value: '2', label: 'Maintenance' },
              { value: '3', label: 'Promotion' },
            ],
          },
        ]}
        onSearch={handleSearch}
        onReset={handleReset}
      />

      <div className="bg-card rounded-lg border border-border">
        <DataTable<AnnouncementRow>
          columns={columns}
          data={data?.list ?? []}
          isLoading={isLoading}
          rowKey={(row) => row.id}
        />
        <Pagination pagination={pagination} />
      </div>

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Announcement"
        description={`Are you sure you want to delete announcement #${deleteTarget?.id}? This action cannot be undone.`}
        variant="danger"
        confirmText="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        isLoading={deleteLoading}
      />
    </div>
  );
}
