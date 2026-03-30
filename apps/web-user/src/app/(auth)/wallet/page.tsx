'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Button, Card, CardBody, Chip, Skeleton, Tabs, Tab } from '@nextui-org/react';
import { ArrowDownToLine, ArrowUpFromLine, Wallet } from 'lucide-react';
import dayjs from 'dayjs';
import { createHttpClient, createWalletApi } from '@lk68/api-client';
import { useApiQuery, usePagination } from '@lk68/ui';
import type { UserWallet, UserWalletLog } from '@lk68/types';
import { WalletLogType } from '@lk68/types';

const http = createHttpClient();
const walletApi = createWalletApi(http);

const LOG_TYPE_COLORS: Record<string, 'success' | 'danger' | 'warning' | 'primary' | 'secondary' | 'default'> = {
  [WalletLogType.DEPOSIT]: 'success',
  [WalletLogType.WITHDRAW]: 'danger',
  [WalletLogType.BET]: 'warning',
  [WalletLogType.WIN]: 'success',
  [WalletLogType.REFUND]: 'primary',
  [WalletLogType.BONUS]: 'secondary',
  [WalletLogType.PENALTY]: 'danger',
};

const FILTER_TABS = ['all', 'deposit', 'withdraw', 'bet', 'win'] as const;

export default function WalletPage() {
  const t = useTranslations('wallet');
  const router = useRouter();
  const [filter, setFilter] = useState<string>('all');
  const { page, limit, total, totalPages, setPage, setTotal, hasNext, hasPrev } =
    usePagination(20);

  const { data: wallet, isLoading: walletLoading } = useApiQuery<UserWallet>(
    () => walletApi.getInfo() as unknown as Promise<UserWallet>,
    [],
  );

  const { data: logsData, isLoading: logsLoading } = useApiQuery<{
    list: UserWalletLog[];
    total: number;
  }>(
    () => walletApi.getLogs({ page, limit }) as unknown as Promise<{ list: UserWalletLog[]; total: number }>,
    [page],
  );

  useEffect(() => {
    if (logsData?.total !== undefined) setTotal(logsData.total);
  }, [logsData?.total, setTotal]);

  const filteredLogs = (logsData?.list || []).filter(
    (log) => filter === 'all' || log.type === filter,
  );

  return (
    <div className="flex flex-col gap-4 p-4">
      <Card className="border border-border bg-surface">
        <CardBody className="items-center gap-3 p-6">
          <Wallet size={28} className="text-gold" />
          {walletLoading ? (
            <Skeleton className="h-10 w-40 rounded-lg" />
          ) : (
            <>
              <p className="text-sm text-gray-400">{t('balance')}</p>
              <p className="gradient-text-tr text-3xl font-bold">
                {(wallet?.balance ?? 0).toLocaleString()}
              </p>
              <p className="text-xs text-gray-500">
                {t('frozenBalance')}: {(wallet?.frozen_balance ?? 0).toLocaleString()}
              </p>
            </>
          )}
        </CardBody>
      </Card>

      <div className="flex gap-3">
        <Button
          className="bg-btn-gradient flex-1 font-semibold text-white"
          startContent={<ArrowDownToLine size={16} />}
          onPress={() => router.push('/deposit')}
        >
          {t('deposit')}
        </Button>
        <Button
          variant="bordered"
          className="flex-1 border-gold text-gold"
          startContent={<ArrowUpFromLine size={16} />}
          onPress={() => router.push('/withdraw')}
        >
          {t('withdraw')}
        </Button>
      </div>

      <div>
        <h3 className="gradient-text-tr mb-3 text-lg font-bold">
          {t('transactionHistory')}
        </h3>

        <Tabs
          selectedKey={filter}
          onSelectionChange={(key) => {
            setFilter(key as string);
            setPage(1);
          }}
          variant="underlined"
          classNames={{
            tabList: 'gap-2 border-b border-border',
            cursor: 'bg-gold',
            tab: 'text-gray-400',
            tabContent: 'group-data-[selected=true]:text-gold',
          }}
          size="sm"
        >
          {FILTER_TABS.map((tab) => (
            <Tab key={tab} title={t(tab === 'all' ? 'all' : `type${tab.charAt(0).toUpperCase() + tab.slice(1)}` as never)} />
          ))}
        </Tabs>

        {logsLoading ? (
          <div className="mt-3 flex flex-col gap-2">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-16 w-full rounded-lg" />
            ))}
          </div>
        ) : filteredLogs.length > 0 ? (
          <div className="mt-3 flex flex-col gap-2">
            {filteredLogs.map((log) => (
              <div
                key={log.id}
                className="flex items-center justify-between rounded-lg bg-surface-light p-3"
              >
                <div className="flex items-center gap-3">
                  <Chip
                    size="sm"
                    color={LOG_TYPE_COLORS[log.type] || 'default'}
                    variant="flat"
                  >
                    {log.type}
                  </Chip>
                  <div>
                    <p className="text-xs text-gray-400">
                      {dayjs(log.created_at).format('YYYY-MM-DD HH:mm')}
                    </p>
                  </div>
                </div>
                <span
                  className={`font-semibold ${
                    log.amount > 0 ? 'text-green-400' : 'text-red-400'
                  }`}
                >
                  {log.amount > 0 ? '+' : ''}
                  {log.amount.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-6 text-center text-sm text-gray-400">
            {t('noTransactions')}
          </p>
        )}

        {totalPages > 1 && (
          <div className="mt-4 flex items-center justify-center gap-4">
            <Button
              size="sm"
              variant="flat"
              isDisabled={!hasPrev}
              onPress={() => setPage(page - 1)}
            >
              ←
            </Button>
            <span className="text-sm text-gray-400">
              {page} / {totalPages}
            </span>
            <Button
              size="sm"
              variant="flat"
              isDisabled={!hasNext}
              onPress={() => setPage(page + 1)}
            >
              →
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
