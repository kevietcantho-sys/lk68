'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useWebSocket, useAuthContext, useApiQuery } from '@lk68/ui';
import type { WsMessage } from '@lk68/types';
import { cn } from '@/lib/utils';
import { gameApi } from '@/lib/api';

interface TableItem {
  id: number;
  name: string;
  gameType: string;
  [key: string]: unknown;
}

interface RoundInfo {
  id: number;
  round_number: string;
  status: string;
  game_type: string;
  [key: string]: unknown;
}

interface BetOption {
  option_name: string;
  option_code: string;
  odds: number;
}

export default function GameBoardPage() {
  const { token } = useAuthContext();
  const wsUrl =
    typeof window !== 'undefined' ? window.__APP_CONFIG__?.WS_URL : undefined;
  const ws = useWebSocket(wsUrl);

  const [tableId, setTableId] = useState<number | null>(null);
  const [round, setRound] = useState<RoundInfo | null>(null);
  const [betOptions, setBetOptions] = useState<BetOption[]>([]);
  const [countdown, setCountdown] = useState(0);
  const [isCountingDown, setIsCountingDown] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const prevTableRef = useRef<number | null>(null);

  const { data: tables } = useApiQuery(
    () => gameApi.getTables() as unknown as Promise<TableItem[]>,
    [],
  );

  // Regular login on connect
  useEffect(() => {
    if (!ws.isConnected || !token) return;
    ws.login(token);
  }, [ws.isConnected, token, ws]);

  // Subscribe / unsubscribe
  useEffect(() => {
    if (prevTableRef.current !== null) {
      ws.unsubscribe(prevTableRef.current);
    }
    if (tableId !== null) {
      ws.subscribe(tableId);
      setRound(null);
      setBetOptions([]);
      setCountdown(0);
      setIsCountingDown(false);
      setResult(null);
      setShowResult(false);
    }
    prevTableRef.current = tableId;
  }, [tableId, ws]);

  // WS handlers
  const onRoundCreated = useCallback((msg: WsMessage) => {
    setRound(msg.data as RoundInfo);
    setResult(null);
    setShowResult(false);
  }, []);

  const onBettingStarted = useCallback((msg: WsMessage) => {
    setRound(msg.data as RoundInfo);
    setIsCountingDown(true);
  }, []);

  const onCountdown = useCallback((msg: WsMessage) => {
    setCountdown((msg.data as { countdown: number }).countdown);
  }, []);

  const onStopSoon = useCallback(() => {
    /* visual handled by timer color */
  }, []);

  const onBettingStopped = useCallback((msg: WsMessage) => {
    setRound(msg.data as RoundInfo);
    setIsCountingDown(false);
    setCountdown(0);
  }, []);

  const onGameResult = useCallback((msg: WsMessage) => {
    const data = msg.data as RoundInfo & { winner?: string; result_text?: string };
    setRound(data);
    setResult(data.winner ?? data.result_text ?? 'Result');
    setShowResult(true);
    setTimeout(() => setShowResult(false), 5000);
  }, []);

  const onRoundCancelled = useCallback(() => {
    setRound(null);
    setIsCountingDown(false);
    setCountdown(0);
  }, []);

  const onBetUpdate = useCallback((msg: WsMessage) => {
    setBetOptions((msg.data as { stats: BetOption[] }).stats ?? []);
  }, []);

  const onError = useCallback((msg: WsMessage) => {
    toast.error((msg.message as string) || 'Error');
  }, []);

  useEffect(() => {
    ws.on('round_created', onRoundCreated);
    ws.on('betting_started', onBettingStarted);
    ws.on('betting_countdown', onCountdown);
    ws.on('stop_betting_soon', onStopSoon);
    ws.on('betting_stopped', onBettingStopped);
    ws.on('game_result', onGameResult);
    ws.on('round_cancelled', onRoundCancelled);
    ws.on('table_bet_update', onBetUpdate);
    ws.on('error', onError);

    return () => {
      ws.off('round_created', onRoundCreated);
      ws.off('betting_started', onBettingStarted);
      ws.off('betting_countdown', onCountdown);
      ws.off('stop_betting_soon', onStopSoon);
      ws.off('betting_stopped', onBettingStopped);
      ws.off('game_result', onGameResult);
      ws.off('round_cancelled', onRoundCancelled);
      ws.off('table_bet_update', onBetUpdate);
      ws.off('error', onError);
    };
  }, [
    ws,
    onRoundCreated,
    onBettingStarted,
    onCountdown,
    onStopSoon,
    onBettingStopped,
    onGameResult,
    onRoundCancelled,
    onBetUpdate,
    onError,
  ]);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // Timer SVG values
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const timerProgress = isCountingDown ? countdown / 30 : 0;
  const dashOffset = circumference * (1 - timerProgress);
  const isUrgent = isCountingDown && countdown <= 5;

  const codeColor: Record<string, string> = {
    meron: 'bg-red-500',
    wala: 'bg-blue-500',
    bdd: 'bg-green-500',
    draw: 'bg-green-500',
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-50 bg-gray-900 text-white flex flex-col overflow-hidden"
    >
      {/* Top bar */}
      <div className="flex items-center justify-between px-4 py-2 bg-gray-800/80">
        <div className="flex items-center gap-3">
          <select
            value={tableId ?? ''}
            onChange={(e) =>
              setTableId(e.target.value ? Number(e.target.value) : null)
            }
            className="h-8 px-2 text-sm border border-gray-600 rounded bg-gray-700 text-white"
          >
            <option value="">Select Table</option>
            {(tables ?? []).map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
          <span className="flex items-center gap-1.5 text-xs text-gray-400">
            <span
              className={cn(
                'w-2 h-2 rounded-full',
                ws.isConnected ? 'bg-green-500' : 'bg-red-500',
              )}
            />
            {ws.isConnected ? 'Live' : 'Offline'}
          </span>
        </div>
        <div className="flex items-center gap-2">
          {round && (
            <span className="text-xs text-gray-400 font-mono">
              Round #{round.round_number}
            </span>
          )}
          <button
            onClick={toggleFullscreen}
            className="p-1.5 rounded hover:bg-gray-700"
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {/* Main content */}
      {!tableId ? (
        <div className="flex-1 flex items-center justify-center text-gray-500">
          Select a table to view the game board
        </div>
      ) : (
        <div className="flex-1 grid grid-cols-3 gap-4 p-4 overflow-hidden">
          {/* Live stream area */}
          <div className="col-span-2 rounded-xl bg-gray-800 flex items-center justify-center">
            <span className="text-gray-500 text-sm">Live Stream</span>
          </div>

          {/* Right panel */}
          <div className="flex flex-col items-center justify-center gap-6">
            {/* Countdown timer */}
            <div className={cn('relative w-44 h-44', isUrgent && 'animate-pulse')}>
              <svg
                className="w-full h-full -rotate-90"
                viewBox="0 0 160 160"
              >
                <circle
                  cx="80"
                  cy="80"
                  r={radius}
                  fill="none"
                  stroke="#374151"
                  strokeWidth="8"
                />
                <circle
                  cx="80"
                  cy="80"
                  r={radius}
                  fill="none"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  className="transition-all duration-1000 ease-linear"
                  stroke={isUrgent ? '#ef4444' : '#3b82f6'}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span
                  className={cn(
                    'text-5xl font-bold tabular-nums',
                    isUrgent && 'text-red-500',
                  )}
                >
                  {isCountingDown ? countdown : '--'}
                </span>
                <span className="text-xs text-gray-400 mt-1">
                  {round?.status === 'betting'
                    ? 'OPEN'
                    : round?.status?.toUpperCase() ?? 'WAITING'}
                </span>
              </div>
            </div>

            {/* Bet options with odds */}
            <div className="w-full space-y-2">
              {betOptions.map((opt) => (
                <div
                  key={opt.option_code}
                  className={cn(
                    'rounded-lg px-4 py-3 flex items-center justify-between',
                    codeColor[opt.option_code.toLowerCase()] ?? 'bg-gray-700',
                  )}
                >
                  <span className="font-semibold">{opt.option_name}</span>
                  <span className="font-mono text-sm">x{opt.odds}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Result overlay */}
      {showResult && result && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 z-10 animate-in fade-in duration-300">
          <div className="text-center">
            <p className="text-lg text-gray-300 mb-2">Result</p>
            <p className="text-6xl font-extrabold uppercase tracking-wider">
              {result}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
