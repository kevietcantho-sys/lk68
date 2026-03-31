'use client';

import { useState, useEffect, useCallback } from 'react';
import dayjs from 'dayjs';
import { X } from 'lucide-react';
import { useApiQuery, usePagination } from '@lk68/ui';
import { usersApi } from '@/lib/api';
import { DataTable, Pagination, StatusBadge } from '@/components/ui';
import type { Column } from '@/components/ui';
import { cn } from '@/lib/utils';

// --- Types ---

interface UserDetail extends Record<string, unknown> {
  id: number;
  username: string;
  realname: string;
  phone: string;
  email: string;
  balance: number;
  invitation_code: string;
  referrer: string;
  created_at: string;
}

interface WalletLog extends Record<string, unknown> {
  id: number;
  type: string;
  amount: number;
  balance_before: number;
  balance_after: number;
  remark: string;
  created_at: string;
}

interface BetRecord extends Record<string, unknown> {
  id: number;
  round_number: string;
  bet_option: string;
  amount: number;
  odds: number;
  win_amount: number;
  status: string;
  created_at: string;
}

interface PaginatedList<T> {
  list: T[];
  total: number;
  page: number;
  limit: number;
}

type TabKey = 'info' | 'wallet' | 'bets';

const tabs: { key: TabKey; label: string }[] = [
  { key: 'info', label: 'Info' },
  { key: 'wallet', label: 'Wallet Logs' },
  { key: 'bets', label: 'Bet History' },
];

// --- Component ---

interface Props {
  open: boolean;
  userId: number | null;
  onClose: () => void;
}

export function UserDetailDrawer({ open, userId, onClose }: Props) {
  const [activeTab, setActiveTab] = useState<TabKey>('info');

  // Reset tab when opening a new user
  useEffect(() => {
    if (open) setActiveTab('info');
  }, [open, userId]);

  return (
    <>
      {/* Backdrop */}
      {open && (
        <div className="fixed inset-0 z-40 bg-black/30" onClick={onClose} />
      )}

      {/* Drawer */}
      <div
        className={cn(
          'fixed top-0 right-0 z-50 h-full w-full max-w-2xl bg-background border-l border-border shadow-xl',
          'transition-transform duration-300 ease-in-out',
          open ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-lg font-semibold">User Detail</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded hover:bg-muted"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border px-6">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={cn(
                'px-4 py-2.5 text-sm font-medium border-b-2 -mb-px transition-colors',
                activeTab === tab.key
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted-foreground hover:text-foreground',
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="overflow-y-auto h-[calc(100%-105px)] p-6">
          {userId && activeTab === 'info' && <InfoTab userId={userId} />}
          {userId && activeTab === 'wallet' && <WalletLogsTab userId={userId} />}
          {userId && activeTab === 'bets' && <BetHistoryTab userId={userId} />}
        </div>
      </div>
    </>
  );
}

// --- Info Tab ---

function InfoTab({ userId }: { userId: number }) {
  const { data, isLoading } = useApiQuery<UserDetail>(
    () => usersApi.getDetail(userId) as unknown as Promise<UserDetail>,
    [userId],
  );

  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="h-5 bg-muted rounded animate-pulse w-3/4" />
        ))}
      </div>
    );
  }

  if (!data) return <p className="text-muted-foreground">User not found</p>;

  const fields = [
    { label: 'Username', value: data.username },
    { label: 'Real Name', value: data.realname },
    { label: 'Phone', value: data.phone },
    { label: 'Email', value: data.email },
    {
      label: 'Balance',
      value: new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
      }).format(data.balance ?? 0),
    },
    { label: 'Invitation Code', value: data.invitation_code },
    { label: 'Referrer', value: data.referrer },
    { label: 'Created', value: dayjs(data.created_at).format('YYYY-MM-DD HH:mm:ss') },
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {fields.map((f) => (
        <div key={f.label}>
          <span className="text-xs text-muted-foreground">{f.label}</span>
          <p className="text-sm font-medium mt-0.5">{f.value || '-'}</p>
        </div>
      ))}
    </div>
  );
}

// --- Wallet Logs Tab ---

const walletLogCols: Column<WalletLog>[] = [
  { key: 'id', header: 'ID', width: '60px' },
  { key: 'type', header: 'Type' },
  {
    key: 'amount',
    header: 'Amount',
    align: 'right',
    render: (val) => {
      const n = val as number;
      return (
        <span className={n >= 0 ? 'text-emerald-600' : 'text-red-500'}>
          {n >= 0 ? '+' : ''}
          {n?.toFixed(2)}
        </span>
      );
    },
  },
  {
    key: 'balance_before',
    header: 'Before',
    align: 'right',
    render: (val) => (val as number)?.toFixed(2),
  },
  {
    key: 'balance_after',
    header: 'After',
    align: 'right',
    render: (val) => (val as number)?.toFixed(2),
  },
  { key: 'remark', header: 'Remark' },
  {
    key: 'created_at',
    header: 'Created',
    render: (val) => dayjs(val as string).format('YYYY-MM-DD HH:mm'),
  },
];

function WalletLogsTab({ userId }: { userId: number }) {
  const pagination = usePagination(10);

  const { data, isLoading } = useApiQuery<PaginatedList<WalletLog>>(
    () =>
      usersApi.getWalletLogs({
        user_id: userId,
        page: pagination.page,
        limit: pagination.limit,
      }) as unknown as Promise<PaginatedList<WalletLog>>,
    [userId, pagination.page, pagination.limit],
  );

  useEffect(() => {
    if (data) pagination.setTotal(data.total);
  }, [data, pagination.setTotal]);

  return (
    <div>
      <DataTable<WalletLog>
        columns={walletLogCols}
        data={data?.list ?? []}
        isLoading={isLoading}
        rowKey={(row) => row.id}
      />
      <Pagination pagination={pagination} />
    </div>
  );
}

// --- Bet History Tab ---

const betHistoryCols: Column<BetRecord>[] = [
  { key: 'id', header: 'ID', width: '60px' },
  { key: 'round_number', header: 'Round' },
  { key: 'bet_option', header: 'Option' },
  {
    key: 'amount',
    header: 'Amount',
    align: 'right',
    render: (val) => (val as number)?.toFixed(2),
  },
  {
    key: 'odds',
    header: 'Odds',
    align: 'right',
    render: (val) => (val as number)?.toFixed(2),
  },
  {
    key: 'win_amount',
    header: 'Win',
    align: 'right',
    render: (val) => {
      const n = val as number;
      return (
        <span className={n > 0 ? 'text-emerald-600' : ''}>
          {n?.toFixed(2)}
        </span>
      );
    },
  },
  {
    key: 'status',
    header: 'Status',
    render: (val) => (
      <StatusBadge
        status={val as string}
        variantMap={{
          win: 'success',
          won: 'success',
          lose: 'danger',
          lost: 'danger',
          pending: 'warning',
          cancelled: 'default',
          settled: 'info',
        }}
      />
    ),
  },
  {
    key: 'created_at',
    header: 'Created',
    render: (val) => dayjs(val as string).format('YYYY-MM-DD HH:mm'),
  },
];

function BetHistoryTab({ userId }: { userId: number }) {
  const pagination = usePagination(10);

  const { data, isLoading } = useApiQuery<PaginatedList<BetRecord>>(
    () =>
      usersApi.getBetHistory({
        user_id: userId,
        page: pagination.page,
        limit: pagination.limit,
      }) as unknown as Promise<PaginatedList<BetRecord>>,
    [userId, pagination.page, pagination.limit],
  );

  useEffect(() => {
    if (data) pagination.setTotal(data.total);
  }, [data, pagination.setTotal]);

  return (
    <div>
      <DataTable<BetRecord>
        columns={betHistoryCols}
        data={data?.list ?? []}
        isLoading={isLoading}
        rowKey={(row) => row.id}
      />
      <Pagination pagination={pagination} />
    </div>
  );
}
