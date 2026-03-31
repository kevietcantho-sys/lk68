'use client';

import { useState, useEffect, useCallback } from 'react';
import { Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import { useApiQuery, usePagination } from '@lk68/ui';
import { bannerApi } from '@/lib/api';
import {
  PageHeader,
  DataTable,
  Pagination,
  StatusBadge,
  ConfirmDialog,
} from '@/components/ui';
import type { Column } from '@/components/ui';
import { BannerFormDialog } from './_components/banner-form-dialog';

interface BannerRow extends Record<string, unknown> {
  id: number;
  title: string;
  image: string;
  type: string;
  link: string;
  status: number;
  created_at: string;
}

interface PaginatedBanners {
  list: BannerRow[];
  total: number;
}

export default function BannersPage() {
  const pagination = usePagination(10);
  const [formOpen, setFormOpen] = useState(false);
  const [editBanner, setEditBanner] = useState<BannerRow | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<BannerRow | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const { data, isLoading, refetch } = useApiQuery<PaginatedBanners>(
    () =>
      bannerApi.getList({
        page: pagination.page,
        limit: pagination.limit,
      }) as unknown as Promise<PaginatedBanners>,
    [pagination.page, pagination.limit],
  );

  useEffect(() => {
    if (data) pagination.setTotal(data.total);
  }, [data, pagination.setTotal]);

  const handleDelete = useCallback(async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      await bannerApi.remove(deleteTarget.id);
      toast.success('Banner deleted');
      setDeleteTarget(null);
      refetch();
    } catch {
      toast.error('Failed to delete banner');
    } finally {
      setDeleteLoading(false);
    }
  }, [deleteTarget, refetch]);

  const columns: Column<BannerRow>[] = [
    { key: 'id', header: 'ID', width: '60px' },
    {
      key: 'image',
      header: 'Image',
      width: '80px',
      render: (val) =>
        val ? (
          <img
            src={val as string}
            alt="banner"
            className="w-16 h-10 object-cover rounded border border-border"
          />
        ) : (
          '-'
        ),
    },
    { key: 'title', header: 'Title' },
    { key: 'type', header: 'Type', width: '100px' },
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
      key: 'link',
      header: 'Link',
      render: (val) =>
        val ? (
          <a
            href={val as string}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline text-xs truncate max-w-[150px] block"
          >
            {val as string}
          </a>
        ) : (
          '-'
        ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_val, row) => (
        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => {
              setEditBanner(row);
              setFormOpen(true);
            }}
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
        title="Banners"
        description="Manage promotional banners"
        actions={
          <button
            onClick={() => {
              setEditBanner(null);
              setFormOpen(true);
            }}
            className="h-9 px-4 text-sm rounded bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            Add
          </button>
        }
      />

      <div className="bg-card rounded-lg border border-border">
        <DataTable<BannerRow>
          columns={columns}
          data={data?.list ?? []}
          isLoading={isLoading}
          rowKey={(row) => row.id}
        />
        <Pagination pagination={pagination} />
      </div>

      <BannerFormDialog
        open={formOpen}
        banner={editBanner}
        onClose={() => {
          setFormOpen(false);
          setEditBanner(null);
        }}
        onSuccess={() => {
          setFormOpen(false);
          setEditBanner(null);
          refetch();
        }}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Banner"
        description={`Are you sure you want to delete "${deleteTarget?.title}"? This action cannot be undone.`}
        variant="danger"
        confirmText="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        isLoading={deleteLoading}
      />
    </div>
  );
}
