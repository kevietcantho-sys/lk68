'use client';

import { useState, useEffect, useCallback } from 'react';
import { Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import { useApiQuery, usePagination } from '@lk68/ui';
import { adminApi } from '@/lib/api';
import {
  PageHeader,
  DataTable,
  Pagination,
  ConfirmDialog,
} from '@/components/ui';
import type { Column } from '@/components/ui';
import { AdminFormDialog } from './_components/admin-form-dialog';

interface AdminRow extends Record<string, unknown> {
  id: number;
  username: string;
  role_ids?: number[];
  menu_ids?: number[];
  table_id: number | null;
  allow_change_odds_trigger: number;
  created_at: string;
  admin_role?: Array<{ id: number; role_id: number; role?: { name: string } }>;
}

interface PaginatedAdmins {
  list: AdminRow[];
  total: number;
}

export default function AdminsPage() {
  const pagination = usePagination(10);
  const [formOpen, setFormOpen] = useState(false);
  const [editAdmin, setEditAdmin] = useState<AdminRow | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminRow | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const { data, isLoading, refetch } = useApiQuery<PaginatedAdmins>(
    () =>
      adminApi.getList({
        page: pagination.page,
        limit: pagination.limit,
      }) as unknown as Promise<PaginatedAdmins>,
    [pagination.page, pagination.limit],
  );

  useEffect(() => {
    if (data) pagination.setTotal(data.total);
  }, [data, pagination.setTotal]);

  const handleDelete = useCallback(async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      await adminApi.remove(deleteTarget.id);
      toast.success('Admin deleted');
      setDeleteTarget(null);
      refetch();
    } catch {
      toast.error('Failed to delete admin');
    } finally {
      setDeleteLoading(false);
    }
  }, [deleteTarget, refetch]);

  const getRoleNames = (row: AdminRow): string => {
    if (row.admin_role && row.admin_role.length > 0) {
      return row.admin_role
        .map((ar) => ar.role?.name || `Role #${ar.role_id}`)
        .join(', ');
    }
    return '-';
  };

  const columns: Column<AdminRow>[] = [
    { key: 'id', header: 'ID', width: '60px' },
    { key: 'username', header: 'Username' },
    {
      key: 'admin_role',
      header: 'Roles',
      render: (_val, row) => (
        <span className="text-xs">{getRoleNames(row)}</span>
      ),
    },
    {
      key: 'table_id',
      header: 'Table',
      width: '80px',
      render: (val) => (val != null ? String(val) : '-'),
    },
    {
      key: 'allow_change_odds_trigger',
      header: 'Odds Trigger',
      width: '100px',
      render: (val) => (
        <span className={`text-xs font-medium ${val === 1 ? 'text-emerald-600' : 'text-muted-foreground'}`}>
          {val === 1 ? 'Yes' : 'No'}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_val, row) => (
        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => {
              setEditAdmin(row);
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
        title="Admins"
        description="Manage admin accounts"
        actions={
          <button
            onClick={() => {
              setEditAdmin(null);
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
        <DataTable<AdminRow>
          columns={columns}
          data={data?.list ?? []}
          isLoading={isLoading}
          rowKey={(row) => row.id}
        />
        <Pagination pagination={pagination} />
      </div>

      <AdminFormDialog
        open={formOpen}
        admin={editAdmin}
        onClose={() => {
          setFormOpen(false);
          setEditAdmin(null);
        }}
        onSuccess={() => {
          setFormOpen(false);
          setEditAdmin(null);
          refetch();
        }}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Admin"
        description={`Are you sure you want to delete admin "${deleteTarget?.username}"? This action cannot be undone.`}
        variant="danger"
        confirmText="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        isLoading={deleteLoading}
      />
    </div>
  );
}
