'use client';

import { useState, useMemo } from 'react';
import { useTranslations } from 'next-intl';
import { Button, Input } from '@nextui-org/react';
import type { BetOption, RoundBetOption, UserBet } from '@lk68/types';
import { GameRoundStatus, GameTypeCode, CockfightWinner } from '@lk68/types';

interface BettingPanelProps {
  gameTypeCode: string;
  betOptions: BetOption[];
  roundBetOptions?: RoundBetOption[];
  roundStatus: GameRoundStatus | null;
  roundId: number | null;
  tableId: number;
  balance: number;
  userBets: UserBet[];
  onPlaceBet: (betOptionId: number, amount: number, odds: number) => void;
}

const QUICK_AMOUNTS = [10, 50, 100, 500, 1000];

/** Map bet_value to cockfight color classes */
const cockfightColors: Record<string, { bg: string; border: string; text: string }> = {
  [CockfightWinner.MERON]: { bg: 'bg-meron/20', border: 'border-meron', text: 'text-meron' },
  [CockfightWinner.WALA]: { bg: 'bg-wala/20', border: 'border-wala', text: 'text-wala' },
  [CockfightWinner.BDD]: { bg: 'bg-bdd/20', border: 'border-bdd', text: 'text-bdd' },
};

export default function BettingPanel({
  gameTypeCode,
  betOptions,
  roundBetOptions,
  roundStatus,
  roundId,
  tableId,
  balance,
  userBets,
  onPlaceBet,
}: BettingPanelProps) {
  const t = useTranslations('game');
  const [selectedOptionId, setSelectedOptionId] = useState<number | null>(null);
  const [amount, setAmount] = useState('');

  const isBetting = roundStatus === GameRoundStatus.BETTING;
  const betAmountNum = Number(amount) || 0;

  /** Merge betOptions with roundBetOptions odds */
  const mergedOptions = useMemo(() => {
    return betOptions.map((opt) => {
      const roundOpt = roundBetOptions?.find((ro) => ro.bet_option_id === opt.id);
      return { ...opt, currentOdds: roundOpt?.odds ?? opt.odds };
    });
  }, [betOptions, roundBetOptions]);

  const selectedOption = mergedOptions.find((o) => o.id === selectedOptionId);
  const potentialWin = selectedOption
    ? (betAmountNum * selectedOption.currentOdds).toFixed(2)
    : '0.00';

  const canBet =
    isBetting &&
    selectedOptionId !== null &&
    betAmountNum > 0 &&
    betAmountNum <= balance &&
    roundId !== null;

  const handlePlaceBet = () => {
    if (!canBet || !selectedOption) return;
    onPlaceBet(selectedOption.id, betAmountNum, selectedOption.currentOdds);
    setAmount('');
  };

  /** User bets for this round */
  const currentBets = userBets.filter((b) => b.round_id === roundId);

  const isCockfight = gameTypeCode === GameTypeCode.COCKFIGHT;

  return (
    <div className="flex flex-col gap-3">
      {/* Bet options grid */}
      <div className={`grid gap-2 ${isCockfight ? 'grid-cols-3' : 'grid-cols-2'}`}>
        {mergedOptions.map((opt) => {
          const isSelected = selectedOptionId === opt.id;
          const colors = isCockfight
            ? cockfightColors[opt.bet_value] || { bg: 'bg-surface', border: 'border-border', text: 'text-white' }
            : { bg: 'bg-surface', border: 'border-border', text: 'text-white' };

          const label = isCockfight
            ? t(opt.bet_value as 'meron' | 'wala' | 'bdd')
            : t(opt.bet_value as 'big' | 'small' | 'odd' | 'even' | 'triple');

          return (
            <button
              key={opt.id}
              disabled={!isBetting}
              onClick={() => setSelectedOptionId(opt.id)}
              className={`flex flex-col items-center gap-1 rounded-xl border-2 px-3 py-3 transition-all ${
                colors.bg
              } ${isSelected ? `${colors.border} ring-1 ring-gold` : 'border-transparent'} ${
                !isBetting ? 'opacity-50' : 'active:scale-95'
              }`}
            >
              <span className={`text-sm font-bold ${colors.text}`}>{label}</span>
              <span className="text-xs text-gray-400">
                {t('odds')}: {opt.currentOdds}
              </span>
            </button>
          );
        })}
      </div>

      {/* Amount input */}
      <div className="flex flex-col gap-2">
        <div className="flex flex-wrap gap-1.5">
          {QUICK_AMOUNTS.map((qa) => (
            <button
              key={qa}
              disabled={!isBetting}
              onClick={() => setAmount(String(qa))}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                Number(amount) === qa
                  ? 'border-gold bg-gold/20 text-gold'
                  : 'border-border bg-surface text-gray-300'
              } ${!isBetting ? 'opacity-50' : ''}`}
            >
              {qa.toLocaleString()}
            </button>
          ))}
        </div>

        <Input
          type="number"
          label={t('betAmount')}
          placeholder="0"
          size="sm"
          value={amount}
          onValueChange={setAmount}
          isDisabled={!isBetting}
          classNames={{
            inputWrapper: 'bg-surface border border-border',
          }}
          endContent={
            selectedOption && betAmountNum > 0 ? (
              <span className="whitespace-nowrap text-xs text-gold">
                {t('potentialWin')}: {potentialWin}
              </span>
            ) : null
          }
        />
      </div>

      {/* Place bet button */}
      <Button
        onPress={handlePlaceBet}
        isDisabled={!canBet}
        className="bg-btn-gradient w-full font-bold text-white"
        size="lg"
      >
        {!isBetting
          ? t('bettingClosed')
          : betAmountNum > balance
            ? t('insufficientBalance')
            : t('placeBet')}
      </Button>

      {/* Current round bets */}
      {currentBets.length > 0 && (
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-medium text-gray-400">{t('myBets')}</span>
          {currentBets.map((bet) => {
            const opt = betOptions.find((o) => o.id === bet.bet_option_id);
            const label = opt
              ? isCockfight
                ? t(opt.bet_value as 'meron' | 'wala' | 'bdd')
                : opt.name
              : `#${bet.bet_option_id}`;

            return (
              <div
                key={bet.id}
                className="flex items-center justify-between rounded-lg bg-surface px-3 py-2 text-xs"
              >
                <span className="font-medium">{label}</span>
                <div className="flex items-center gap-3">
                  <span className="text-gray-400">
                    {bet.bet_amount.toLocaleString()} x {bet.odds}
                  </span>
                  <span className="font-bold text-gold">
                    {bet.potential_win.toLocaleString()}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
