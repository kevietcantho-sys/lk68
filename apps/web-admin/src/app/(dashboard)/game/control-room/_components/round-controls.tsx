'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import { cn } from '@/lib/utils';
import { gameApi } from '@/lib/api';
import { ConfirmDialog } from '@/components/ui';
import { useControlRoomStore } from '@/stores/control-room';
import { ResultInput } from './result-input';
import { BettingTimer } from './betting-timer';

export function RoundControls() {
  const currentTableId = useControlRoomStore((s) => s.currentTableId);
  const currentRound = useControlRoomStore((s) => s.currentRound);
  const countdown = useControlRoomStore((s) => s.countdown);
  const isCountingDown = useControlRoomStore((s) => s.isCountingDown);

  const [duration, setDuration] = useState(30);
  const [loading, setLoading] = useState(false);
  const [cancelConfirm, setCancelConfirm] = useState(false);

  const status = currentRound?.status ?? null;

  const act = async (label: string, fn: () => Promise<unknown>) => {
    setLoading(true);
    try {
      await fn();
      toast.success(label);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : `Failed: ${label}`);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = () =>
    act('Round created', () =>
      gameApi.createRound({ tableId: currentTableId! }) as unknown as Promise<void>,
    );

  const handleStartBetting = () =>
    act('Betting started', () =>
      gameApi.startBetting({ id: currentRound!.id, duration }) as unknown as Promise<void>,
    );

  const handleStopSoon = () =>
    act('Stop soon sent', () =>
      gameApi.stopBettingSoon({ id: currentRound!.id }) as unknown as Promise<void>,
    );

  const handleStopBetting = () =>
    act('Betting stopped', () =>
      gameApi.stopBetting({ id: currentRound!.id }) as unknown as Promise<void>,
    );

  const handleCancel = async () => {
    setCancelConfirm(false);
    await act('Round cancelled', () =>
      gameApi.cancelRound({ id: currentRound!.id }) as unknown as Promise<void>,
    );
  };

  const handlePause = () =>
    act('Round paused', () =>
      gameApi.pauseRound({ id: currentRound!.id }) as unknown as Promise<void>,
    );

  const handleResume = () =>
    act('Round resumed', () =>
      gameApi.resumeRound({ id: currentRound!.id }) as unknown as Promise<void>,
    );

  return (
    <div className="rounded-lg border p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium">Round Controls</h3>
        {currentRound && (
          <span className="text-xs font-mono text-muted-foreground">
            #{currentRound.round_number} &middot; {currentRound.status}
          </span>
        )}
      </div>

      {/* Timer */}
      {(status === 'betting' || isCountingDown) && (
        <div className="flex justify-center py-2">
          <BettingTimer
            countdown={countdown}
            isActive={isCountingDown}
            totalDuration={duration}
          />
        </div>
      )}

      {/* No round — create */}
      {!currentRound && (
        <button
          onClick={handleCreate}
          disabled={loading || !currentTableId}
          className="w-full py-3 rounded-lg bg-primary text-white font-medium hover:bg-primary/90 disabled:opacity-50"
        >
          Create Round
        </button>
      )}

      {/* Waiting — start betting */}
      {status === 'waiting' && (
        <div className="flex items-end gap-3">
          <div className="flex-1">
            <label className="text-xs text-muted-foreground block mb-1">
              Duration (s)
            </label>
            <input
              type="number"
              min={5}
              max={120}
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value) || 30)}
              className="w-full h-10 px-3 border rounded-lg bg-background text-sm"
            />
          </div>
          <button
            onClick={handleStartBetting}
            disabled={loading}
            className="h-10 px-6 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 disabled:opacity-50"
          >
            Start Betting
          </button>
        </div>
      )}

      {/* Betting — stop soon / stop */}
      {status === 'betting' && (
        <div className="flex gap-3">
          <button
            onClick={handleStopSoon}
            disabled={loading}
            className="flex-1 py-2.5 rounded-lg bg-amber-500 text-white font-medium hover:bg-amber-600 disabled:opacity-50"
          >
            Stop Soon
          </button>
          <button
            onClick={handleStopBetting}
            disabled={loading}
            className="flex-1 py-2.5 rounded-lg bg-amber-700 text-white font-medium hover:bg-amber-800 disabled:opacity-50"
          >
            Stop Betting
          </button>
        </div>
      )}

      {/* Running — result input */}
      {status === 'running' && currentRound && (
        <ResultInput round={currentRound} />
      )}

      {/* Pause / Resume / Cancel — available for any active round */}
      {currentRound && !['finished', 'cancelled'].includes(status ?? '') && (
        <div className="flex gap-3 pt-2 border-t">
          {status === 'paused' ? (
            <button
              onClick={handleResume}
              disabled={loading}
              className="flex-1 py-2 rounded-lg border border-green-500 text-green-600 font-medium hover:bg-green-50 disabled:opacity-50"
            >
              Resume
            </button>
          ) : (
            <button
              onClick={handlePause}
              disabled={loading}
              className={cn(
                'flex-1 py-2 rounded-lg border font-medium disabled:opacity-50',
                'border-muted-foreground text-muted-foreground hover:bg-muted',
              )}
            >
              Pause
            </button>
          )}
          <button
            onClick={() => setCancelConfirm(true)}
            disabled={loading}
            className="flex-1 py-2 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700 disabled:opacity-50"
          >
            Cancel Round
          </button>
        </div>
      )}

      <ConfirmDialog
        open={cancelConfirm}
        title="Cancel Round"
        description="Are you sure you want to cancel this round? All bets will be refunded."
        confirmText="Cancel Round"
        variant="danger"
        isLoading={loading}
        onConfirm={handleCancel}
        onCancel={() => setCancelConfirm(false)}
      />
    </div>
  );
}
