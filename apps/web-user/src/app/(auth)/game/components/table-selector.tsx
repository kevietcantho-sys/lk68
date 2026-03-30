'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { Card, CardBody, Chip, Skeleton } from '@nextui-org/react';
import { Swords, Dice5 } from 'lucide-react';
import { createHttpClient, createGameApi } from '@lk68/api-client';
import type { Table } from '@lk68/types';
import { GameTypeCode } from '@lk68/types';

const http = createHttpClient();
const gameApi = createGameApi(http);

export default function TableSelector() {
  const t = useTranslations('game');
  const router = useRouter();
  const [tables, setTables] = useState<Table[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    gameApi
      .getTables()
      .then((res) => setTables(res as unknown as Table[]))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col gap-3 p-4">
        <h2 className="gradient-text-tr text-lg font-bold">{t('selectTable')}</h2>
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-20 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  const onlineTables = tables.filter((tb) => tb.online_status === 1);
  const offlineTables = tables.filter((tb) => tb.online_status !== 1);

  return (
    <div className="flex flex-col gap-3 p-4">
      <h2 className="gradient-text-tr text-lg font-bold">{t('selectTable')}</h2>
      {tables.length === 0 && (
        <p className="text-center text-sm text-gray-400">{t('selectTable')}</p>
      )}
      {[...onlineTables, ...offlineTables].map((table) => {
        const isOnline = table.online_status === 1;
        const GameIcon =
          table.game_type_code === GameTypeCode.COCKFIGHT ? Swords : Dice5;

        return (
          <Card
            key={table.id}
            isPressable={isOnline}
            isDisabled={!isOnline}
            onPress={() => router.push(`/game?tableId=${table.id}`)}
            className="border border-border bg-surface"
          >
            <CardBody className="gap-2 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <GameIcon size={20} className="text-gold" />
                  <span className="font-semibold">{table.name}</span>
                </div>
                <Chip
                  size="sm"
                  variant="dot"
                  color={isOnline ? 'success' : 'default'}
                  classNames={{
                    dot: isOnline ? 'bg-green-500' : 'bg-gray-500',
                  }}
                >
                  {isOnline ? 'Online' : 'Offline'}
                </Chip>
              </div>
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span>
                  {table.game_type_code === GameTypeCode.COCKFIGHT
                    ? t('cockfight')
                    : t('sicbo')}
                </span>
                <span>
                  {t('minBet')}: {table.min_bet.toLocaleString()} -{' '}
                  {t('maxBet')}: {table.max_bet.toLocaleString()}
                </span>
              </div>
            </CardBody>
          </Card>
        );
      })}
    </div>
  );
}
