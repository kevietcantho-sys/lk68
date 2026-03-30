'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { createHttpClient, createGameApi } from '@lk68/api-client';
import type { GameRound } from '@lk68/types';
import { GameTypeCode, CockfightWinner } from '@lk68/types';

const http = createHttpClient();
const gameApi = createGameApi(http);

interface PastResultsProps {
  tableId: number;
  gameTypeCode: string;
  /** Trigger refresh when a new result arrives */
  refreshKey?: number;
}

const winnerColorMap: Record<string, string> = {
  [CockfightWinner.MERON]: 'bg-meron',
  [CockfightWinner.WALA]: 'bg-wala',
  [CockfightWinner.BDD]: 'bg-bdd',
};

export default function PastResults({ tableId, gameTypeCode, refreshKey }: PastResultsProps) {
  const t = useTranslations('game');
  const [rounds, setRounds] = useState<GameRound[]>([]);

  useEffect(() => {
    gameApi
      .getPastRounds({ tableId, limit: 20 })
      .then((res) => {
        const data = res as unknown as { list?: GameRound[]; data?: GameRound[] } | GameRound[];
        if (Array.isArray(data)) {
          setRounds(data);
        } else if (Array.isArray(data?.list)) {
          setRounds(data.list);
        } else if (Array.isArray(data?.data)) {
          setRounds(data.data);
        }
      })
      .catch(() => {});
  }, [tableId, refreshKey]);

  const isCockfight = gameTypeCode === GameTypeCode.COCKFIGHT;

  if (rounds.length === 0) return null;

  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-gray-400">{t('pastResults')}</span>
      <div className="flex flex-wrap gap-1.5">
        {rounds.map((round) => {
          if (isCockfight) {
            const winner = round.cockfightResult?.winner;
            const color = winner ? winnerColorMap[winner] : 'bg-gray-600';
            const label = winner
              ? t(winner as 'meron' | 'wala' | 'bdd').charAt(0).toUpperCase()
              : '?';
            return (
              <span
                key={round.id}
                title={`#${round.round_number}`}
                className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold text-white ${color}`}
              >
                {label}
              </span>
            );
          }

          // Sicbo
          const sr = round.sicboResult;
          return (
            <span
              key={round.id}
              title={`#${round.round_number}`}
              className="flex h-6 items-center justify-center rounded-md bg-surface-light px-1.5 text-[10px] font-bold text-gray-300"
            >
              {sr ? `${sr.dice1}${sr.dice2}${sr.dice3}` : '?'}
            </span>
          );
        })}
      </div>
    </div>
  );
}
