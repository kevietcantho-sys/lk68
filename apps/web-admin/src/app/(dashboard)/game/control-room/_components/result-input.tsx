'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import { cn } from '@/lib/utils';
import { gameApi } from '@/lib/api';
import { ConfirmDialog } from '@/components/ui';
import type { RoundInfo } from '@/stores/control-room';

interface ResultInputProps {
  round: RoundInfo;
}

export function ResultInput({ round }: ResultInputProps) {
  const gameType = (round.game_type || '').toLowerCase();

  if (gameType.includes('cockfight') || gameType.includes('cock')) {
    return <CockfightResultInput roundId={round.id} />;
  }

  if (gameType.includes('sicbo') || gameType.includes('dice')) {
    return <SicboResultInput roundId={round.id} />;
  }

  return (
    <p className="text-sm text-muted-foreground">
      Unknown game type: {round.game_type}
    </p>
  );
}

function CockfightResultInput({ roundId }: { roundId: number }) {
  const [confirm, setConfirm] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!confirm) return;
    setLoading(true);
    try {
      await (gameApi.setCockfightResult({
        roundId,
        winner: confirm,
      }) as unknown as Promise<void>);
      toast.success(`Result set: ${confirm.toUpperCase()}`);
      setConfirm(null);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to set result');
    } finally {
      setLoading(false);
    }
  };

  const options = [
    { value: 'meron', label: 'MERON', cls: 'bg-red-500 hover:bg-red-600' },
    { value: 'wala', label: 'WALA', cls: 'bg-blue-500 hover:bg-blue-600' },
    { value: 'bdd', label: 'BDD', cls: 'bg-green-500 hover:bg-green-600' },
  ];

  return (
    <div>
      <h4 className="text-sm font-medium mb-3">Set Result</h4>
      <div className="flex gap-3">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setConfirm(opt.value)}
            className={cn(
              'flex-1 py-4 rounded-lg text-white font-bold text-lg transition-colors',
              opt.cls,
            )}
          >
            {opt.label}
          </button>
        ))}
      </div>

      <ConfirmDialog
        open={confirm !== null}
        title="Confirm Result"
        description={`Set the result as "${confirm?.toUpperCase()}"?`}
        confirmText="Submit Result"
        variant="default"
        isLoading={loading}
        onConfirm={handleSubmit}
        onCancel={() => setConfirm(null)}
      />
    </div>
  );
}

function SicboResultInput({ roundId }: { roundId: number }) {
  const [dice, setDice] = useState({ dice1: 1, dice2: 1, dice3: 1 });
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (key: 'dice1' | 'dice2' | 'dice3', val: string) => {
    const n = Math.max(1, Math.min(6, Number(val) || 1));
    setDice((prev) => ({ ...prev, [key]: n }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await (gameApi.setSicboResult({
        roundId,
        ...dice,
      }) as unknown as Promise<void>);
      toast.success(`Result set: ${dice.dice1}-${dice.dice2}-${dice.dice3}`);
      setShowConfirm(false);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to set result');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h4 className="text-sm font-medium mb-3">Set Dice Result</h4>
      <div className="flex items-end gap-3">
        {(['dice1', 'dice2', 'dice3'] as const).map((key, idx) => (
          <div key={key}>
            <label className="text-xs text-muted-foreground block mb-1">
              Dice {idx + 1}
            </label>
            <input
              type="number"
              min={1}
              max={6}
              value={dice[key]}
              onChange={(e) => handleChange(key, e.target.value)}
              className="w-16 h-12 text-center text-lg font-bold border rounded-lg bg-background"
            />
          </div>
        ))}
        <button
          onClick={() => setShowConfirm(true)}
          className="px-4 h-12 bg-primary text-white rounded-lg hover:bg-primary/90 font-medium"
        >
          Submit Result
        </button>
      </div>

      <ConfirmDialog
        open={showConfirm}
        title="Confirm Dice Result"
        description={`Set result as ${dice.dice1}-${dice.dice2}-${dice.dice3}?`}
        confirmText="Submit Result"
        isLoading={loading}
        onConfirm={handleSubmit}
        onCancel={() => setShowConfirm(false)}
      />
    </div>
  );
}
