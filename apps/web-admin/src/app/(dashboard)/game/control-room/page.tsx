'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useWebSocket, useAuthContext, useApiQuery } from '@lk68/ui';
import type { WsMessage } from '@lk68/types';
import { cn } from '@/lib/utils';
import { gameApi } from '@/lib/api';
import { useControlRoomStore } from '@/stores/control-room';
import { ControlPanel } from './_components/control-panel';

interface TableItem {
  id: number;
  name: string;
  gameType: string;
  [key: string]: unknown;
}

export default function GameControlRoomPage() {
  const { token } = useAuthContext();
  const wsUrl =
    typeof window !== 'undefined' ? window.__APP_CONFIG__?.WS_URL : undefined;
  const ws = useWebSocket(wsUrl);

  const {
    currentTableId,
    setCurrentTableId,
    setCurrentRound,
    setBetStats,
    setCountdown,
    setIsCountingDown,
    addRecentRound,
    reset,
  } = useControlRoomStore();

  const [isFullscreen, setIsFullscreen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const prevTableRef = useRef<number | null>(null);

  const { data: tables } = useApiQuery(
    () => gameApi.getTables() as unknown as Promise<TableItem[]>,
    [],
  );

  // Admin login on WS connect
  useEffect(() => {
    if (!ws.isConnected || !token) return;
    ws.adminLogin(token);
  }, [ws.isConnected, token, ws]);

  // Subscribe / unsubscribe when table changes
  useEffect(() => {
    if (prevTableRef.current !== null) {
      ws.unsubscribe(prevTableRef.current);
    }
    if (currentTableId !== null) {
      ws.subscribe(currentTableId);
      reset();
    }
    prevTableRef.current = currentTableId;
  }, [currentTableId, ws, reset]);

  // WS event handlers
  const handleRoundCreated = useCallback(
    (msg: WsMessage) => setCurrentRound(msg.data as never),
    [setCurrentRound],
  );

  const handleBettingStarted = useCallback(
    (msg: WsMessage) => {
      setCurrentRound(msg.data as never);
      setIsCountingDown(true);
    },
    [setCurrentRound, setIsCountingDown],
  );

  const handleBettingCountdown = useCallback(
    (msg: WsMessage) => setCountdown((msg.data as { countdown: number }).countdown),
    [setCountdown],
  );

  const handleStopSoon = useCallback(() => {
    toast('Betting stopping soon...', { icon: '⏳' });
  }, []);

  const handleBettingStopped = useCallback(
    (msg: WsMessage) => {
      setCurrentRound(msg.data as never);
      setIsCountingDown(false);
      setCountdown(0);
    },
    [setCurrentRound, setIsCountingDown, setCountdown],
  );

  const handleGameResult = useCallback(
    (msg: WsMessage) => {
      const round = msg.data as never;
      setCurrentRound(round);
      addRecentRound(round);
    },
    [setCurrentRound, addRecentRound],
  );

  const handleRoundCancelled = useCallback(() => {
    setCurrentRound(null);
    setIsCountingDown(false);
    setCountdown(0);
  }, [setCurrentRound, setIsCountingDown, setCountdown]);

  const handleBetUpdate = useCallback(
    (msg: WsMessage) => setBetStats((msg.data as { stats: never[] }).stats ?? []),
    [setBetStats],
  );

  const handleError = useCallback((msg: WsMessage) => {
    toast.error((msg.message as string) || 'WebSocket error');
  }, []);

  useEffect(() => {
    ws.on('round_created', handleRoundCreated);
    ws.on('betting_started', handleBettingStarted);
    ws.on('betting_countdown', handleBettingCountdown);
    ws.on('stop_betting_soon', handleStopSoon);
    ws.on('betting_stopped', handleBettingStopped);
    ws.on('game_result', handleGameResult);
    ws.on('round_cancelled', handleRoundCancelled);
    ws.on('table_bet_update', handleBetUpdate);
    ws.on('error', handleError);

    return () => {
      ws.off('round_created', handleRoundCreated);
      ws.off('betting_started', handleBettingStarted);
      ws.off('betting_countdown', handleBettingCountdown);
      ws.off('stop_betting_soon', handleStopSoon);
      ws.off('betting_stopped', handleBettingStopped);
      ws.off('game_result', handleGameResult);
      ws.off('round_cancelled', handleRoundCancelled);
      ws.off('table_bet_update', handleBetUpdate);
      ws.off('error', handleError);
    };
  }, [
    ws,
    handleRoundCreated,
    handleBettingStarted,
    handleBettingCountdown,
    handleStopSoon,
    handleBettingStopped,
    handleGameResult,
    handleRoundCancelled,
    handleBetUpdate,
    handleError,
  ]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  return (
    <div ref={containerRef} className="p-6 space-y-4 bg-background min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Control Room</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Real-time game control and monitoring
          </p>
        </div>
        <div className="flex items-center gap-3">
          {/* Connection indicator */}
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span
              className={cn(
                'w-2 h-2 rounded-full',
                ws.isConnected ? 'bg-green-500' : 'bg-red-500',
              )}
            />
            {ws.isConnected ? 'Connected' : 'Disconnected'}
          </span>

          {/* Table selector */}
          <select
            value={currentTableId ?? ''}
            onChange={(e) =>
              setCurrentTableId(e.target.value ? Number(e.target.value) : null)
            }
            className="h-9 px-3 text-sm border rounded-lg bg-background"
          >
            <option value="">Select Table</option>
            {(tables ?? []).map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} ({t.gameType})
              </option>
            ))}
          </select>

          {/* Fullscreen toggle */}
          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-lg border hover:bg-muted"
            title={isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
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
      {currentTableId ? (
        <ControlPanel />
      ) : (
        <div className="flex items-center justify-center py-24 text-muted-foreground text-sm">
          Select a table to begin
        </div>
      )}
    </div>
  );
}
