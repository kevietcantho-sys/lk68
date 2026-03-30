'use client';

import { useEffect, useCallback, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useWebSocketContext } from '@lk68/ui';
import type { Table, GameRound, UserBet } from '@lk68/types';
import type { WsMessage } from '@lk68/types';

import TableSelector from './components/table-selector';
import LiveStream from './components/live-stream';
import RoundStatus from './components/round-status';
import BettingPanel from './components/betting-panel';
import PastResults from './components/past-results';

/** Extract data payload from WsMessage */
const msgData = (msg: WsMessage) =>
  (msg as Record<string, unknown>).data as Record<string, unknown> | undefined;

export default function GamePage() {
  const searchParams = useSearchParams();
  const tableIdParam = searchParams?.get('tableId') ?? null;
  const tableId = tableIdParam ? Number(tableIdParam) : null;
  const t = useTranslations('game');
  const ws = useWebSocketContext();
  const subscribedRef = useRef(false);

  const [tableInfo, setTableInfo] = useState<Table | null>(null);
  const [currentRound, setCurrentRound] = useState<GameRound | null>(null);
  const [userBets, setUserBets] = useState<UserBet[]>([]);
  const [balance, setBalance] = useState(0);
  const [countdown, setCountdown] = useState(0);
  const [resultRefreshKey, setResultRefreshKey] = useState(0);
  const [loading, setLoading] = useState(!!tableId);

  const handleSubscribed = useCallback((msg: WsMessage) => {
    const d = msgData(msg);
    if (!d) return;
    setTableInfo(d.tableInfo as Table);
    setCurrentRound(d.currentRound as GameRound | null);
    setUserBets((d.userBets as UserBet[]) || []);
    setBalance((d.balance as number) || 0);
    setLoading(false);
  }, []);

  const handleRoundCreated = useCallback((msg: WsMessage) => {
    const d = msgData(msg);
    if (d?.round) { setCurrentRound(d.round as GameRound); setUserBets([]); setCountdown(0); }
  }, []);

  const handleBettingStarted = useCallback((msg: WsMessage) => {
    const d = msgData(msg);
    if (d?.round) setCurrentRound(d.round as GameRound);
    if (typeof d?.duration === 'number') setCountdown(d.duration as number);
  }, []);

  const handleBettingStopped = useCallback((msg: WsMessage) => {
    const d = msgData(msg);
    if (d?.round) setCurrentRound(d.round as GameRound);
    setCountdown(0);
  }, []);

  const handleCountdown = useCallback((msg: WsMessage) => {
    const d = msgData(msg);
    if (typeof d?.duration === 'number') setCountdown(d.duration as number);
  }, []);

  const handleGameResult = useCallback((msg: WsMessage) => {
    const d = msgData(msg);
    if (d?.round) {
      setCurrentRound(d.round as GameRound);
      setCountdown(0);
      setResultRefreshKey((k) => k + 1);
    }
  }, []);

  const handleCancelled = useCallback((msg: WsMessage) => {
    const d = msgData(msg);
    if (d?.round) setCurrentRound(d.round as GameRound);
    setCountdown(0);
  }, []);

  const handleBetPlaced = useCallback((msg: WsMessage) => {
    const d = msgData(msg);
    if (d?.bet) setUserBets((prev) => [...prev, d!.bet as UserBet]);
  }, []);

  const handleBalance = useCallback((msg: WsMessage) => {
    const d = msgData(msg);
    if (typeof d?.balance === 'number') setBalance(d.balance as number);
  }, []);

  const handlePause = useCallback((msg: WsMessage) => {
    const d = msgData(msg);
    if (d?.round) setCurrentRound(d.round as GameRound);
  }, []);

  useEffect(() => {
    if (!tableId) return;
    const evts: [string, (m: WsMessage) => void][] = [
      ['subscribed', handleSubscribed], ['round_created', handleRoundCreated],
      ['betting_started', handleBettingStarted], ['betting_stopped', handleBettingStopped],
      ['betting_countdown', handleCountdown], ['game_result', handleGameResult],
      ['round_cancelled', handleCancelled], ['bet_placed', handleBetPlaced],
      ['balance_updated', handleBalance], ['round_pause', handlePause],
    ];
    evts.forEach(([t, h]) => ws.on(t, h));
    if (!subscribedRef.current) { ws.subscribe(tableId); subscribedRef.current = true; }
    return () => {
      evts.forEach(([t, h]) => ws.off(t, h));
      ws.unsubscribe(tableId);
      subscribedRef.current = false;
    };
  }, [tableId, ws, handleSubscribed, handleRoundCreated, handleBettingStarted,
    handleBettingStopped, handleCountdown, handleGameResult, handleCancelled,
    handleBetPlaced, handleBalance, handlePause]);

  const handlePlaceBet = useCallback(
    (betOptionId: number, betAmount: number, odds: number) => {
      if (!tableId || !currentRound) return;
      ws.send('place_bet', [{ tableId, roundId: currentRound.id, betOptionId, betAmount, odds }]);
    },
    [tableId, currentRound, ws],
  );

  if (!tableId) return <TableSelector />;

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-gold border-t-transparent" />
      </div>
    );
  }

  const betOptions = tableInfo?.betOptions || [];
  const gameTypeCode = tableInfo?.game_type_code || '';

  return (
    <div className="flex flex-col gap-3 p-4 pb-20">
      <div className="flex items-center justify-between rounded-lg bg-surface px-4 py-2">
        <span className="text-xs text-gray-400">{t('title')}: {tableInfo?.name}</span>
        <span className="text-sm font-bold text-gold">{balance.toLocaleString()}</span>
      </div>
      <LiveStream liveRooms={tableInfo?.liveRooms} />
      <RoundStatus round={currentRound} countdown={countdown} gameTypeCode={gameTypeCode} />
      <BettingPanel
        gameTypeCode={gameTypeCode}
        betOptions={betOptions}
        roundBetOptions={currentRound?.roundBetOptions}
        roundStatus={currentRound?.status ?? null}
        roundId={currentRound?.id ?? null}
        tableId={tableId}
        balance={balance}
        userBets={userBets}
        onPlaceBet={handlePlaceBet}
      />
      <PastResults tableId={tableId} gameTypeCode={gameTypeCode} refreshKey={resultRefreshKey} />
    </div>
  );
}
