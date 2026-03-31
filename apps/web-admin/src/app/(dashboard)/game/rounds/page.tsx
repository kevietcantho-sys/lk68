'use client';

import { useState, useEffect, useCallback } from 'react';
import { Eye, Video } from 'lucide-react';
import { useApiQuery, usePagination } from '@lk68/ui';
import dayjs from 'dayjs';
import { gameApi } from '@/lib/api';
import {
  DataTable,
  Column,
  PageHeader,
  SearchBar,
  StatusBadge,
  Pagination,
} from '@/components/ui';
import { RoundDetailDialog } from './_components/round-detail-dialog';
import { VideoUrlDialog } from './_components/video-url-dialog';

interface RoundRow {
  id: number;
  round_number: string;
  table_name: string;
  gameType: string;
  status: string;
  total_bet: number;
  total_win: number;
  created_at: string;
  [key: string]: unknown;
}

interface PaginatedRounds {
  list: RoundRow[];
  total: number;
}

const statusVariantMap: Record<string, 'default' | 'info' | 'warning' | 'success' | 'danger'> = {
  waiting: 'default',
  betting: 'info',
  running: 'warning',
  finished: 'success',
  cancelled: 'danger',
};

export default function GameRoundsPage() {
  const pagination = usePagination(10);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [detailId, setDetailId] = useState<number | null>(null);
  const [videoRound, setVideoRound] = useState<RoundRow | null>(null);

  const { data, isLoading, refetch } = useApiQuery(
    () =>
      gameApi.getRounds({
        page: pagination.page,
        limit: pagination.limit,
        ...filters,
      }) as unknown as Promise<PaginatedRounds>,
    [pagination.page, pagination.limit, filters],
  );

  useEffect(() => {
    if (data) pagination.setTotal(data.total);
  }, [data, pagination.setTotal]);

  const handleSearch = useCallback((f: Record<string, string>) => {
    setFilters(f);
  }, []);

  const columns: Column<RoundRow>[] = [
    { key: 'id', header: 'ID', width: '60px' },
    { key: 'round_number', header: 'Round #' },
    { key: 'table_name', header: 'Table' },
    { key: 'gameType', header: 'Game Type' },
    {
      key: 'status',
      header: 'Status',
      render: (v) => (
        <StatusBadge status={v as string} variantMap={statusVariantMap} />
      ),
    },
    {
      key: 'total_bet',
      header: 'Total Bet',
      align: 'right',
      render: (v) => Number(v || 0).toLocaleString(),
    },
    {
      key: 'total_win',
      header: 'Total Win',
      align: 'right',
      render: (v) => Number(v || 0).toLocaleString(),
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
              setDetailId(row.id);
            }}
            className="p-1.5 rounded hover:bg-muted"
            title="View Detail"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setVideoRound(row);
            }}
            className="p-1.5 rounded hover:bg-muted"
            title="Set Video URL"
          >
            <Video className="w-3.5 h-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6 space-y-4">
      <PageHeader
        title="Game Rounds"
        description="View and manage game rounds"
      />

      <SearchBar
        fields={[
          { key: 'tableId', label: 'Table ID', placeholder: 'Table ID' },
          {
            key: 'status',
            label: 'Status',
            type: 'select',
            options: [
              { value: 'waiting', label: 'Waiting' },
              { value: 'betting', label: 'Betting' },
              { value: 'running', label: 'Running' },
              { value: 'finished', label: 'Finished' },
              { value: 'cancelled', label: 'Cancelled' },
            ],
          },
        ]}
        onSearch={handleSearch}
        onReset={() => setFilters({})}
      />

      <DataTable
        columns={columns}
        data={data?.list ?? []}
        isLoading={isLoading}
        rowKey={(row) => row.id}
      />

      <Pagination pagination={pagination} />

      {detailId !== null && (
        <RoundDetailDialog
          roundId={detailId}
          onClose={() => setDetailId(null)}
        />
      )}

      {videoRound && (
        <VideoUrlDialog
          round={videoRound}
          onClose={() => setVideoRound(null)}
          onSuccess={() => {
            setVideoRound(null);
            refetch();
          }}
        />
      )}
    </div>
  );
}
