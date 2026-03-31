'use client';

import { useState, useEffect, useCallback } from 'react';
import { Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import { useApiQuery, usePagination } from '@lk68/ui';
import { customerServiceApi } from '@/lib/api';
import {
  PageHeader,
  DataTable,
  Pagination,
  StatusBadge,
  ConfirmDialog,
} from '@/components/ui';
import type { Column } from '@/components/ui';
import { CsFormDialog } from './_components/cs-form-dialog';

interface CsRow extends Record<string, unknown> {
  id: number;
  type: string;
  name: string;
  link: string;
  remark: string | null;
  created_at: string;
}

interface PaginatedCs {
  list: CsRow[];
  total: number;
}

const typeVariantMap: Record<string, 'default' | 'success' | 'warning' | 'danger'> = {
  telegram: 'success',
  whatsapp: 'success',
  zalo: 'success',
  phone: 'warning',
  other: 'default',
};

export default function CustomerServicePage() {
  const pagination = usePagination(10);
  const [formOpen, setFormOpen] = useState(false);
  const [editItem, setEditItem] = useState<CsRow | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<CsRow | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const { data, isLoading, refetch } = useApiQuery<PaginatedCs>(
    () =>
      customerServiceApi.getList({
        page: pagination.page,
        limit: pagination.limit,
      }) as unknown as Promise<PaginatedCs>,
    [pagination.page, pagination.limit],
  );

  useEffect(() => {
    if (data) pagination.setTotal(data.total);
  }, [data, pagination.setTotal]);

  const handleDelete = useCallback(async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      await customerServiceApi.remove(deleteTarget.id);
      toast.success('Customer service entry deleted');
      setDeleteTarget(null);
      refetch();
    } catch {
      toast.error('Failed to delete');
    } finally {
      setDeleteLoading(false);
    }
  }, [deleteTarget, refetch]);

  const columns: Column<CsRow>[] = [
    { key: 'id', header: 'ID', width: '60px' },
    {
      key: 'type',
      header: 'Type',
      render: (val) => (
        <StatusBadge status={val as string} variantMap={typeVariantMap} />
      ),
    },
    { key: 'name', header: 'Name' },
    {
      key: 'link',
      header: 'Link',
      render: (val) =>
        val ? (
          <a
            href={val as string}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline text-xs truncate max-w-[200px] block"
          >
            {val as string}
          </a>
        ) : (
          '-'
        ),
    },
    {
      key: 'remark',
      header: 'Remark',
      render: (val) => (
        <span className="text-muted-foreground text-xs">{(val as string) || '-'}</span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_val, row) => (
        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => {
              setEditItem(row);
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
        title="Customer Service"
        description="Configure customer service channels"
        actions={
          <button
            onClick={() => {
              setEditItem(null);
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
        <DataTable<CsRow>
          columns={columns}
          data={data?.list ?? []}
          isLoading={isLoading}
          rowKey={(row) => row.id}
        />
        <Pagination pagination={pagination} />
      </div>

      <CsFormDialog
        open={formOpen}
        item={editItem}
        onClose={() => {
          setFormOpen(false);
          setEditItem(null);
        }}
        onSuccess={() => {
          setFormOpen(false);
          setEditItem(null);
          refetch();
        }}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Customer Service"
        description={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
        variant="danger"
        confirmText="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        isLoading={deleteLoading}
      />
    </div>
  );
}
