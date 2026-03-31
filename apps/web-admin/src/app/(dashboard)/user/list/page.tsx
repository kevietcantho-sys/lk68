'use client';

import { useState, useEffect, useCallback } from 'react';
import dayjs from 'dayjs';
import toast from 'react-hot-toast';
import { useApiQuery, usePagination } from '@lk68/ui';
import { usersApi } from '@/lib/api';
import { PageHeader, SearchBar, DataTable, Pagination, StatusBadge, ConfirmDialog } from '@/components/ui';
import type { Column } from '@/components/ui';
import { UserDetailDrawer } from './_components/user-detail-drawer';
import { UserEditDialog } from './_components/user-edit-dialog';

interface UserRow extends Record<string, unknown> {
  id: number;
  username: string;
  realname: string;
  phone: string;
  balance: number;
  is_active: number;
  created_at: string;
}

interface PaginatedUsers {
  list: UserRow[];
  total: number;
  page: number;
  limit: number;
}

const searchFields = [
  { key: 'username', label: 'Username', placeholder: 'Search username' },
  { key: 'phone', label: 'Phone', placeholder: 'Search phone' },
  { key: 'realname', label: 'Real Name', placeholder: 'Search real name' },
  { key: 'invitation_code', label: 'Invitation Code', placeholder: 'Search code' },
];

export default function UserListPage() {
  const pagination = usePagination(10);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const [editUser, setEditUser] = useState<UserRow | null>(null);
  const [statusToggle, setStatusToggle] = useState<UserRow | null>(null);
  const [statusLoading, setStatusLoading] = useState(false);

  const { data, isLoading, refetch } = useApiQuery<PaginatedUsers>(
    () =>
      usersApi.getList({
        page: pagination.page,
        limit: pagination.limit,
        ...filters,
      }) as unknown as Promise<PaginatedUsers>,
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

  const handleRowClick = useCallback((row: UserRow) => {
    setSelectedUserId(row.id);
    setDrawerOpen(true);
  }, []);

  const handleStatusConfirm = useCallback(async () => {
    if (!statusToggle) return;
    setStatusLoading(true);
    try {
      await usersApi.updateStatus({
        id: statusToggle.id,
        is_active: statusToggle.is_active === 1 ? 0 : 1,
      });
      toast.success('Status updated');
      setStatusToggle(null);
      refetch();
    } catch {
      toast.error('Failed to update status');
    } finally {
      setStatusLoading(false);
    }
  }, [statusToggle, refetch]);

  const columns: Column<UserRow>[] = [
    { key: 'id', header: 'ID', width: '60px' },
    { key: 'username', header: 'Username' },
    { key: 'realname', header: 'Real Name' },
    { key: 'phone', header: 'Phone' },
    {
      key: 'balance',
      header: 'Balance',
      align: 'right',
      render: (val) => formatCurrency(val as number),
    },
    {
      key: 'is_active',
      header: 'Status',
      render: (val) => (
        <StatusBadge
          status={val === 1 ? 'Active' : 'Inactive'}
          variantMap={{ Active: 'success', Inactive: 'danger' }}
        />
      ),
    },
    {
      key: 'created_at',
      header: 'Created',
      render: (val) => dayjs(val as string).format('YYYY-MM-DD HH:mm'),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_val, row) => (
        <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={() => setEditUser(row)}
            className="px-2.5 py-1 text-xs rounded border border-input hover:bg-muted"
          >
            Edit
          </button>
          <button
            onClick={() => setStatusToggle(row)}
            className={`px-2.5 py-1 text-xs rounded text-white ${
              row.is_active === 1
                ? 'bg-destructive hover:bg-destructive/90'
                : 'bg-emerald-600 hover:bg-emerald-700'
            }`}
          >
            {row.is_active === 1 ? 'Disable' : 'Enable'}
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6 space-y-4">
      <PageHeader title="User Management" description="Manage platform users" />

      <SearchBar fields={searchFields} onSearch={handleSearch} onReset={handleReset} />

      <div className="bg-card rounded-lg border border-border">
        <DataTable<UserRow>
          columns={columns}
          data={data?.list ?? []}
          isLoading={isLoading}
          onRowClick={handleRowClick}
          rowKey={(row) => row.id}
        />
        <Pagination pagination={pagination} />
      </div>

      <UserDetailDrawer
        open={drawerOpen}
        userId={selectedUserId}
        onClose={() => setDrawerOpen(false)}
      />

      <UserEditDialog
        open={!!editUser}
        user={editUser}
        onClose={() => setEditUser(null)}
        onSuccess={() => {
          setEditUser(null);
          refetch();
        }}
      />

      <ConfirmDialog
        open={!!statusToggle}
        onConfirm={handleStatusConfirm}
        onCancel={() => setStatusToggle(null)}
        title="Toggle User Status"
        description={`Are you sure you want to ${statusToggle?.is_active === 1 ? 'disable' : 'enable'} user "${statusToggle?.username}"?`}
        confirmText={statusToggle?.is_active === 1 ? 'Disable' : 'Enable'}
        variant={statusToggle?.is_active === 1 ? 'danger' : 'default'}
        isLoading={statusLoading}
      />
    </div>
  );
}

function formatCurrency(value?: number): string {
  if (value == null) return '$0.00';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(value);
}
