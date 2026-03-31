'use client';

import { useState, useCallback } from 'react';
import { Plus, Pencil, Trash2, Key, Power } from 'lucide-react';
import { useApiQuery } from '@lk68/ui';
import toast from 'react-hot-toast';
import dayjs from 'dayjs';
import { gameApi } from '@/lib/api';
import {
  DataTable,
  Column,
  PageHeader,
  SearchBar,
  StatusBadge,
  ConfirmDialog,
} from '@/components/ui';
import { TableFormDialog } from './_components/table-form-dialog';
import { TableApiKeyDialog } from './_components/table-api-key-dialog';

interface TableRow {
  id: number;
  name: string;
  gameType: string;
  minBet: number;
  maxBet: number;
  online_status: number;
  status: number;
  created_at: string;
  [key: string]: unknown;
}

export default function GameTablesPage() {
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [formOpen, setFormOpen] = useState(false);
  const [editingTable, setEditingTable] = useState<TableRow | null>(null);
  const [apiKeyTableId, setApiKeyTableId] = useState<number | null>(null);
  const [confirmAction, setConfirmAction] = useState<{
    type: 'delete' | 'toggleStatus';
    table: TableRow;
  } | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const { data, isLoading, refetch } = useApiQuery(
    () => gameApi.getTables(filters) as unknown as Promise<TableRow[]>,
    [filters],
  );

  const tables = data ?? [];

  const handleSearch = useCallback((f: Record<string, string>) => {
    setFilters(f);
  }, []);

  const handleToggleStatus = useCallback(async () => {
    if (!confirmAction || confirmAction.type !== 'toggleStatus') return;
    setActionLoading(true);
    try {
      const t = confirmAction.table;
      await gameApi.updateTableStatus({
        id: t.id,
        status: t.status === 1 ? 0 : 1,
      });
      toast.success('Table status updated');
      refetch();
    } catch {
      toast.error('Failed to update status');
    } finally {
      setActionLoading(false);
      setConfirmAction(null);
    }
  }, [confirmAction, refetch]);

  const handleDelete = useCallback(async () => {
    if (!confirmAction || confirmAction.type !== 'delete') return;
    setActionLoading(true);
    try {
      await gameApi.deleteTable(confirmAction.table.id);
      toast.success('Table deleted');
      refetch();
    } catch {
      toast.error('Failed to delete table');
    } finally {
      setActionLoading(false);
      setConfirmAction(null);
    }
  }, [confirmAction, refetch]);

  const columns: Column<TableRow>[] = [
    { key: 'id', header: 'ID', width: '60px' },
    { key: 'name', header: 'Name' },
    { key: 'gameType', header: 'Game Type' },
    {
      key: 'minBet',
      header: 'Min Bet',
      align: 'right',
      render: (v) => Number(v).toLocaleString(),
    },
    {
      key: 'maxBet',
      header: 'Max Bet',
      align: 'right',
      render: (v) => Number(v).toLocaleString(),
    },
    {
      key: 'online_status',
      header: 'Online',
      render: (v) => (
        <StatusBadge
          status={Number(v) === 1 ? 'online' : 'offline'}
          variantMap={{ online: 'success', offline: 'danger' }}
        />
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (v) => (
        <StatusBadge
          status={Number(v) === 1 ? 'active' : 'inactive'}
          variantMap={{ active: 'success', inactive: 'default' }}
        />
      ),
    },
    {
      key: 'created_at',
      header: 'Created',
      render: (v) => (v ? dayjs(v as string).format('YYYY-MM-DD HH:mm') : '-'),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (_v, row) => (
        <div className="flex items-center gap-1">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setEditingTable(row);
              setFormOpen(true);
            }}
            className="p-1.5 rounded hover:bg-muted"
            title="Edit"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setConfirmAction({ type: 'toggleStatus', table: row });
            }}
            className="p-1.5 rounded hover:bg-muted"
            title="Toggle Status"
          >
            <Power className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setApiKeyTableId(row.id);
            }}
            className="p-1.5 rounded hover:bg-muted"
            title="API Key"
          >
            <Key className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setConfirmAction({ type: 'delete', table: row });
            }}
            className="p-1.5 rounded hover:bg-muted text-destructive"
            title="Delete"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6 space-y-4">
      <PageHeader
        title="Game Tables"
        description="Manage game tables and configurations"
        actions={
          <button
            onClick={() => {
              setEditingTable(null);
              setFormOpen(true);
            }}
            className="h-9 px-4 text-sm rounded bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            Add Table
          </button>
        }
      />

      <SearchBar
        fields={[
          { key: 'name', label: 'Name', placeholder: 'Search by name' },
          {
            key: 'gameType',
            label: 'Game Type',
            type: 'select',
            options: [
              { value: 'cockfight', label: 'Cockfight' },
              { value: 'sicbo', label: 'Sicbo' },
            ],
          },
          {
            key: 'status',
            label: 'Status',
            type: 'select',
            options: [
              { value: '1', label: 'Active' },
              { value: '0', label: 'Inactive' },
            ],
          },
        ]}
        onSearch={handleSearch}
        onReset={() => setFilters({})}
      />

      <DataTable
        columns={columns}
        data={tables}
        isLoading={isLoading}
        rowKey={(row) => row.id}
      />

      <TableFormDialog
        open={formOpen}
        table={editingTable}
        onClose={() => {
          setFormOpen(false);
          setEditingTable(null);
        }}
        onSuccess={() => {
          setFormOpen(false);
          setEditingTable(null);
          refetch();
        }}
      />

      {apiKeyTableId !== null && (
        <TableApiKeyDialog
          tableId={apiKeyTableId}
          onClose={() => setApiKeyTableId(null)}
        />
      )}

      <ConfirmDialog
        open={confirmAction?.type === 'toggleStatus'}
        title="Toggle Table Status"
        description={`Are you sure you want to ${confirmAction?.table.status === 1 ? 'deactivate' : 'activate'} "${confirmAction?.table.name}"?`}
        onConfirm={handleToggleStatus}
        onCancel={() => setConfirmAction(null)}
        isLoading={actionLoading}
      />

      <ConfirmDialog
        open={confirmAction?.type === 'delete'}
        title="Delete Table"
        description={`Are you sure you want to delete "${confirmAction?.table.name}"? This action cannot be undone.`}
        variant="danger"
        confirmText="Delete"
        onConfirm={handleDelete}
        onCancel={() => setConfirmAction(null)}
        isLoading={actionLoading}
      />
    </div>
  );
}
