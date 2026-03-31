'use client';

import { useState, useCallback } from 'react';
import { useApiQuery } from '@lk68/ui';
import toast from 'react-hot-toast';
import dayjs from 'dayjs';
import { gameApi } from '@/lib/api';
import {
  DataTable,
  Column,
  PageHeader,
  SearchBar,
} from '@/components/ui';

interface BetOptionRow {
  id: number;
  name: string;
  code: string;
  gameType: string;
  odds: number;
  status: number;
  updated_at: string;
  [key: string]: unknown;
}

export default function BetOptionsPage() {
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [editingOdds, setEditingOdds] = useState<{ id: number; value: string } | null>(null);

  const { data, isLoading, refetch } = useApiQuery(
    () => gameApi.getBetOptions(filters) as unknown as Promise<BetOptionRow[]>,
    [filters],
  );

  const options = data ?? [];

  const handleSearch = useCallback((f: Record<string, string>) => {
    setFilters(f);
  }, []);

  const handleOddsSave = useCallback(
    async (id: number, value: string) => {
      const odds = parseFloat(value);
      if (isNaN(odds) || odds <= 0) {
        toast.error('Invalid odds value');
        setEditingOdds(null);
        return;
      }
      try {
        await gameApi.updateBetOptionOdds({ id, odds });
        toast.success('Odds updated');
        refetch();
      } catch {
        toast.error('Failed to update odds');
      }
      setEditingOdds(null);
    },
    [refetch],
  );

  const handleStatusToggle = useCallback(
    async (row: BetOptionRow) => {
      try {
        await gameApi.updateBetOptionStatus({
          id: row.id,
          status: row.status === 1 ? 0 : 1,
        });
        toast.success('Status updated');
        refetch();
      } catch {
        toast.error('Failed to update status');
      }
    },
    [refetch],
  );

  const columns: Column<BetOptionRow>[] = [
    { key: 'id', header: 'ID', width: '60px' },
    { key: 'name', header: 'Name' },
    { key: 'code', header: 'Code' },
    { key: 'gameType', header: 'Game Type' },
    {
      key: 'odds',
      header: 'Odds',
      align: 'right',
      render: (v, row) => {
        if (editingOdds?.id === row.id) {
          return (
            <input
              type="number"
              step="0.01"
              autoFocus
              defaultValue={editingOdds.value}
              onBlur={(e) => handleOddsSave(row.id, e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleOddsSave(row.id, (e.target as HTMLInputElement).value);
                if (e.key === 'Escape') setEditingOdds(null);
              }}
              className="w-20 h-7 px-2 text-sm text-right rounded border border-primary bg-background"
            />
          );
        }
        return (
          <button
            onClick={(e) => {
              e.stopPropagation();
              setEditingOdds({ id: row.id, value: String(v) });
            }}
            className="text-primary hover:underline cursor-pointer"
            title="Click to edit"
          >
            {Number(v).toFixed(2)}
          </button>
        );
      },
    },
    {
      key: 'status',
      header: 'Status',
      render: (_v, row) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleStatusToggle(row);
          }}
          className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
            row.status === 1 ? 'bg-emerald-500' : 'bg-gray-300'
          }`}
        >
          <span
            className={`inline-block h-3.5 w-3.5 rounded-full bg-white transition-transform ${
              row.status === 1 ? 'translate-x-[18px]' : 'translate-x-[3px]'
            }`}
          />
        </button>
      ),
    },
    {
      key: 'updated_at',
      header: 'Updated',
      render: (v) => (v ? dayjs(v as string).format('YYYY-MM-DD HH:mm') : '-'),
    },
  ];

  return (
    <div className="p-6 space-y-4">
      <PageHeader
        title="Bet Options"
        description="Configure available bet options"
      />

      <SearchBar
        fields={[
          {
            key: 'gameType',
            label: 'Game Type',
            type: 'select',
            options: [
              { value: 'cockfight', label: 'Cockfight' },
              { value: 'sicbo', label: 'Sicbo' },
            ],
          },
        ]}
        onSearch={handleSearch}
        onReset={() => setFilters({})}
      />

      <DataTable
        columns={columns}
        data={options}
        isLoading={isLoading}
        rowKey={(row) => row.id}
      />
    </div>
  );
}
