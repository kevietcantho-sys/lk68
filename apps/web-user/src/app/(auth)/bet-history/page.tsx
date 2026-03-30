'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Button, Chip, Skeleton, Tabs, Tab } from '@nextui-org/react';
import dayjs from 'dayjs';
import { createHttpClient, createGameApi } from '@lk68/api-client';
import { useApiQuery, usePagination } from '@lk68/ui';
import type { UserBet } from '@lk68/types';
import { BetStatus } from '@lk68/types';

const http = createHttpClient();
const gameApi = createGameApi(http);

const STATUS_COLOR: Record<string, 'success' | 'danger' | 'warning' | 'default'> = {
  [BetStatus.WIN]: 'success',
  [BetStatus.LOSE]: 'danger',
  [BetStatus.PENDING]: 'warning',
  [BetStatus.CANCELLED]: 'default',
  [BetStatus.REFUND]: 'default',
};

const FILTER_TABS: { key: string; status?: string }[] = [
  { key: 'all' },
  { key: 'pending', status: BetStatus.PENDING },
  { key: 'win', status: BetStatus.WIN },
  { key: 'lose', status: BetStatus.LOSE },
  { key: 'cancelled', status: BetStatus.CANCELLED },
  { key: 'refund', status: BetStatus.REFUND },
];

export default function BetHistoryPage() {
  const t = useTranslations('betHistory');
  const [filter, setFilter] = useState('all');
  const { page, limit, total, totalPages, setPage, setTotal, hasNext, hasPrev } =
    usePagination(20);

  const activeTab = FILTER_TABS.find((f) => f.key === filter);

  const { data: betsData, isLoading } = useApiQuery<{
    list: UserBet[];
    total: number;
  }>(
    () =>
      gameApi.getUserBets({
        page,
        limit,
        ...(activeTab?.status ? { status: activeTab.status } : {}),
      }) as unknown as Promise<{ list: UserBet[]; total: number }>,
    [page, filter],
  );

  useEffect(() => {
    if (betsData?.total !== undefined) setTotal(betsData.total);
  }, [betsData?.total, setTotal]);

  const bets = betsData?.list || [];

  return (
    <div className="flex flex-col gap-4 p-4">
      <h2 className="gradient-text-tr text-lg font-bold">{t('title')}</h2>

      <Tabs
        selectedKey={filter}
        onSelectionChange={(key) => {
          setFilter(key as string);
          setPage(1);
        }}
        variant="underlined"
        classNames={{
          tabList: 'gap-1 border-b border-border overflow-x-auto flex-nowrap',
          cursor: 'bg-gold',
          tab: 'text-gray-400 min-w-fit',
          tabContent: 'group-data-[selected=true]:text-gold',
        }}
        size="sm"
      >
        {FILTER_TABS.map((tab) => (
          <Tab key={tab.key} title={t(tab.key as never)} />
        ))}
      </Tabs>

      {isLoading ? (
        <div className="flex flex-col gap-3">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-28 w-full rounded-lg" />
          ))}
        </div>
      ) : bets.length > 0 ? (
        <div className="flex flex-col gap-3">
          {bets.map((bet) => (
            <BetCard key={bet.id} bet={bet} t={t} />
          ))}
        </div>
      ) : (
        <p className="mt-6 text-center text-sm text-gray-400">{t('noBets')}</p>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4">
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
  );
}

function BetCard({
  bet,
  t,
}: {
  bet: UserBet;
  t: (key: string) => string;
}) {
  return (
    <div className="rounded-lg border border-border bg-surface p-4">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs text-gray-400">
          {dayjs(bet.bet_time).format('YYYY-MM-DD HH:mm')}
        </span>
        <Chip
          size="sm"
          color={STATUS_COLOR[bet.status] || 'default'}
          variant="flat"
        >
          {t(bet.status as never)}
        </Chip>
      </div>

      <div className="grid grid-cols-2 gap-2 text-sm">
        <div>
          <span className="text-gray-400">{t('betAmount')}: </span>
          <span className="font-semibold">{bet.bet_amount.toLocaleString()}</span>
        </div>
        <div>
          <span className="text-gray-400">{t('odds')}: </span>
          <span className="font-semibold">{bet.odds}x</span>
        </div>
        <div>
          <span className="text-gray-400">{t('winAmount')}: </span>
          <span
            className={`font-semibold ${
              bet.actual_win > 0 ? 'text-green-400' : 'text-gray-300'
            }`}
          >
            {bet.actual_win > 0
              ? `+${bet.actual_win.toLocaleString()}`
              : bet.potential_win.toLocaleString()}
          </span>
        </div>
        <div>
          <span className="text-gray-400">{t('status')}: </span>
          <span className="font-semibold">
            {t(bet.status as never)}
          </span>
        </div>
      </div>
    </div>
  );
}
