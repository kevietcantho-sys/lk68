'use client';

import { useState, useEffect, useCallback } from 'react';
import { Search } from 'lucide-react';
import { useApiQuery, usePagination } from '@lk68/ui';
import dayjs from 'dayjs';
import toast from 'react-hot-toast';
import { walletApi } from '@/lib/api';
import {
  DataTable,
  Column,
  PageHeader,
  StatusBadge,
  Pagination,
} from '@/components/ui';

interface UserResult {
  id: number;
  username: string;
  phone: string;
  balance: number;
  [key: string]: unknown;
}

interface TopupLog {
  id: number;
  user_id: number;
  admin_username: string;
  type: string;
  amount: number;
  remark: string;
  created_at: string;
  [key: string]: unknown;
}

interface PaginatedLogs {
  list: TopupLog[];
  total: number;
}

const typeVariantMap: Record<string, 'default' | 'info' | 'warning' | 'success' | 'danger'> = {
  deposit: 'success',
  increase: 'info',
  deduct: 'danger',
};

export default function WalletAdjustmentsPage() {
  const pagination = usePagination(10);

  // User search
  const [searchQuery, setSearchQuery] = useState('');
  const [foundUser, setFoundUser] = useState<UserResult | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  // Topup form
  const [topupType, setTopupType] = useState<'deposit' | 'increase' | 'deduct'>('deposit');
  const [amount, setAmount] = useState('');
  const [remark, setRemark] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Logs
  const { data: logsData, isLoading: logsLoading, refetch } = useApiQuery(
    () =>
      walletApi.getTopupLogs({
        page: pagination.page,
        limit: pagination.limit,
      }) as unknown as Promise<PaginatedLogs>,
    [pagination.page, pagination.limit],
  );

  useEffect(() => {
    if (logsData) pagination.setTotal(logsData.total);
  }, [logsData, pagination.setTotal]);

  const handleSearchUser = useCallback(async () => {
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    try {
      const query = searchQuery.trim();
      const params: Record<string, string> = {};
      if (/^\d+$/.test(query)) {
        params.user_id = query;
      } else if (/^[0-9+]/.test(query) && query.length >= 8) {
        params.phone = query;
      } else {
        params.username = query;
      }
      const result = await (walletApi.searchUserForTopup(params) as unknown as Promise<UserResult>);
      setFoundUser(result);
    } catch {
      toast.error('User not found');
      setFoundUser(null);
    } finally {
      setIsSearching(false);
    }
  }, [searchQuery]);

  const handleTopup = useCallback(async () => {
    if (!foundUser || !amount) {
      toast.error('Please select a user and enter an amount');
      return;
    }
    setIsSubmitting(true);
    try {
      await (walletApi.adminTopup({
        user_id: foundUser.id,
        type: topupType,
        amount: Number(amount),
        remark: remark.trim() || undefined,
      }) as unknown as Promise<void>);
      toast.success('Wallet adjustment successful');
      setAmount('');
      setRemark('');
      setFoundUser(null);
      setSearchQuery('');
      refetch();
    } catch {
      toast.error('Failed to adjust wallet');
    } finally {
      setIsSubmitting(false);
    }
  }, [foundUser, topupType, amount, remark, refetch]);

  const inputClass = 'w-full h-9 px-3 text-sm rounded border border-input bg-background';

  const logColumns: Column<TopupLog>[] = [
    { key: 'id', header: 'ID', width: '60px' },
    { key: 'user_id', header: 'User ID', width: '80px' },
    { key: 'admin_username', header: 'Admin' },
    {
      key: 'type',
      header: 'Type',
      render: (v) => <StatusBadge status={v as string} variantMap={typeVariantMap} />,
    },
    {
      key: 'amount',
      header: 'Amount',
      align: 'right',
      render: (v) => Number(v || 0).toLocaleString(),
    },
    { key: 'remark', header: 'Remark', render: (v) => (v as string) || '-' },
    {
      key: 'created_at',
      header: 'Created',
      render: (v) => (v ? dayjs(v as string).format('YYYY-MM-DD HH:mm') : '-'),
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <PageHeader title="Wallet Adjustments" description="Manual wallet balance adjustments" />

      {/* Search user section */}
      <div className="bg-card rounded-lg border border-border p-5 space-y-4">
        <h3 className="font-semibold">Find User</h3>
        <div className="flex gap-2">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearchUser()}
            className={inputClass}
            placeholder="User ID, username, or phone..."
            style={{ maxWidth: 320 }}
          />
          <button
            onClick={handleSearchUser}
            disabled={isSearching}
            className="h-9 px-4 text-sm rounded bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 flex items-center gap-1.5"
          >
            <Search className="w-3.5 h-3.5" />
            Search
          </button>
        </div>

        {foundUser && (
          <div className="flex items-center gap-6 p-4 bg-muted/50 rounded-lg">
            <div>
              <span className="text-xs text-muted-foreground">Username</span>
              <p className="font-medium">{foundUser.username}</p>
            </div>
            <div>
              <span className="text-xs text-muted-foreground">Phone</span>
              <p className="font-medium">{foundUser.phone || '-'}</p>
            </div>
            <div>
              <span className="text-xs text-muted-foreground">Balance</span>
              <p className="font-medium">{Number(foundUser.balance || 0).toLocaleString()}</p>
            </div>
          </div>
        )}
      </div>

      {/* Topup form */}
      {foundUser && (
        <div className="bg-card rounded-lg border border-border p-5 space-y-4">
          <h3 className="font-semibold">Adjust Wallet</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Type</label>
              <select
                value={topupType}
                onChange={(e) => setTopupType(e.target.value as 'deposit' | 'increase' | 'deduct')}
                className={inputClass}
              >
                <option value="deposit">Deposit</option>
                <option value="increase">Increase</option>
                <option value="deduct">Deduct</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Amount</label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className={inputClass}
                placeholder="0"
                min="0"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Remark</label>
              <input
                type="text"
                value={remark}
                onChange={(e) => setRemark(e.target.value)}
                className={inputClass}
                placeholder="Optional remark"
              />
            </div>
          </div>
          <button
            onClick={handleTopup}
            disabled={isSubmitting || !amount}
            className="h-9 px-6 text-sm rounded bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
          >
            {isSubmitting ? 'Processing...' : 'Submit'}
          </button>
        </div>
      )}

      {/* Topup logs */}
      <div className="space-y-4">
        <h3 className="font-semibold">Adjustment Logs</h3>
        <DataTable
          columns={logColumns}
          data={logsData?.list ?? []}
          isLoading={logsLoading}
          rowKey={(row) => row.id}
        />
        <Pagination pagination={pagination} />
      </div>
    </div>
  );
}
