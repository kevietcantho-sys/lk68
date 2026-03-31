'use client';

import { useState, useEffect, useCallback } from 'react';
import { Plus } from 'lucide-react';
import dayjs from 'dayjs';
import toast from 'react-hot-toast';
import { useApiQuery, usePagination } from '@lk68/ui';
import { roleApi } from '@/lib/api';
import {
  PageHeader,
  DataTable,
  Pagination,
  ConfirmDialog,
} from '@/components/ui';
import type { Column } from '@/components/ui';
import { RoleFormDialog } from './_components/role-form-dialog';

interface RoleRow extends Record<string, unknown> {
  id: number;
  name: string;
  menu_ids?: number[];
  created_at: string;
}

interface PaginatedRoles {
  list: RoleRow[];
  total: number;
}

export default function RolesPage() {
  const pagination = usePagination(10);
  const [formOpen, setFormOpen] = useState(false);
  const [editRole, setEditRole] = useState<RoleRow | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<RoleRow | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const { data, isLoading, refetch } = useApiQuery<PaginatedRoles>(
    () =>
      roleApi.getList({
        page: pagination.page,
        limit: pagination.limit,
      }) as unknown as Promise<PaginatedRoles>,
    [pagination.page, pagination.limit],
  );

  useEffect(() => {
    if (data) pagination.setTotal(data.total);
  }, [data, pagination.setTotal]);

  const handleDelete = useCallback(async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      await roleApi.remove(deleteTarget.id);
      toast.success('Role deleted');
      setDeleteTarget(null);
      refetch();
    } catch {
      toast.error('Failed to delete role');
    } finally {
      setDeleteLoading(false);
    }
  }, [deleteTarget, refetch]);

  const columns: Column<RoleRow>[] = [
    { key: 'id', header: 'ID', width: '60px' },
    { key: 'name', header: 'Name' },
    {
      key: 'created_at',
      header: 'Created',
      render: (val) => (val ? dayjs(val as string).format('YYYY-MM-DD HH:mm') : '-'),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_val, row) => (
        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => {
              setEditRole(row);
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
        title="Roles"
        description="Manage admin roles and permissions"
        actions={
          <button
            onClick={() => {
              setEditRole(null);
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
        <DataTable<RoleRow>
          columns={columns}
          data={data?.list ?? []}
          isLoading={isLoading}
          rowKey={(row) => row.id}
        />
        <Pagination pagination={pagination} />
      </div>

      <RoleFormDialog
        open={formOpen}
        role={editRole}
        onClose={() => {
          setFormOpen(false);
          setEditRole(null);
        }}
        onSuccess={() => {
          setFormOpen(false);
          setEditRole(null);
          refetch();
        }}
      />

      <ConfirmDialog
        open={!!deleteTarget}
        title="Delete Role"
        description={`Are you sure you want to delete role "${deleteTarget?.name}"? This action cannot be undone.`}
        variant="danger"
        confirmText="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        isLoading={deleteLoading}
      />
    </div>
  );
}
