'use client';

import { useTranslations } from 'next-intl';
import { Chip } from '@nextui-org/react';
import type { GameRound, CockfightResult, SicboResult } from '@lk68/types';
import { GameRoundStatus, GameTypeCode, CockfightWinner } from '@lk68/types';

interface RoundStatusProps {
  round: GameRound | null;
  countdown: number;
  gameTypeCode?: string;
}

const statusColorMap: Record<string, 'warning' | 'success' | 'primary' | 'danger' | 'default'> = {
  [GameRoundStatus.WAITING]: 'default',
  [GameRoundStatus.BETTING]: 'success',
  [GameRoundStatus.RUNNING]: 'primary',
  [GameRoundStatus.FINISHED]: 'warning',
  [GameRoundStatus.CANCELLED]: 'danger',
};

function CockfightResultDisplay({ result }: { result?: CockfightResult }) {
  const t = useTranslations('game');
  if (!result?.winner) return null;

  const winnerConfig: Record<string, { label: string; color: string }> = {
    [CockfightWinner.MERON]: { label: t('meron'), color: 'bg-meron' },
    [CockfightWinner.WALA]: { label: t('wala'), color: 'bg-wala' },
    [CockfightWinner.BDD]: { label: t('bdd'), color: 'bg-bdd' },
  };
  const cfg = winnerConfig[result.winner];
  if (!cfg) return null;

  return (
    <span className={`${cfg.color} inline-flex items-center rounded-md px-2 py-0.5 text-xs font-bold text-white`}>
      {cfg.label}
    </span>
  );
}

function SicboResultDisplay({ result }: { result?: SicboResult }) {
  if (!result) return null;
  return (
    <div className="flex items-center gap-1">
      {[result.dice1, result.dice2, result.dice3].map((d, i) => (
        <span
          key={i}
          className="flex h-7 w-7 items-center justify-center rounded-md bg-surface-light text-xs font-bold"
        >
          {d}
        </span>
      ))}
      <span className="ml-1 text-xs text-gray-400">= {result.total_points}</span>
    </div>
  );
}

export default function RoundStatus({ round, countdown, gameTypeCode }: RoundStatusProps) {
  const t = useTranslations('game');

  if (!round) {
    return (
      <div className="flex items-center justify-between rounded-xl bg-surface px-4 py-3">
        <span className="text-sm text-gray-400">{t('waiting')}</span>
      </div>
    );
  }

  const statusKey = round.status as string;
  const statusLabel = t(statusKey === 'betting' ? 'betting' : statusKey);
  const chipColor = statusColorMap[round.status] || 'default';
  const isBetting = round.status === GameRoundStatus.BETTING;
  const isFinished = round.status === GameRoundStatus.FINISHED;
  const isCockfight = gameTypeCode === GameTypeCode.COCKFIGHT;

  return (
    <div className="flex flex-col gap-2 rounded-xl bg-surface px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-300">
            {t('round')} #{round.round_number}
          </span>
          <Chip size="sm" color={chipColor} variant="flat">
            {statusLabel}
          </Chip>
        </div>

        {isBetting && countdown > 0 && (
          <div className="flex items-center gap-1.5">
            <span className="text-xs text-gray-400">{t('remainingTime')}</span>
            <span className="min-w-[2rem] text-center text-lg font-bold text-gold tabular-nums">
              {countdown}s
            </span>
          </div>
        )}
      </div>

      {isFinished && (
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400">{t('result')}:</span>
          {isCockfight ? (
            <CockfightResultDisplay result={round.cockfightResult} />
          ) : (
            <SicboResultDisplay result={round.sicboResult} />
          )}
        </div>
      )}
    </div>
  );
}
