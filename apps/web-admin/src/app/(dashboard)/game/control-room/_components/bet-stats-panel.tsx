'use client';

import { cn } from '@/lib/utils';
import { useControlRoomStore } from '@/stores/control-room';

const codeColorMap: Record<string, string> = {
  meron: 'bg-red-500/10 border-red-500 text-red-600',
  wala: 'bg-blue-500/10 border-blue-500 text-blue-600',
  bdd: 'bg-green-500/10 border-green-500 text-green-600',
  draw: 'bg-green-500/10 border-green-500 text-green-600',
};

function getColor(code: string) {
  const key = code.toLowerCase();
  return codeColorMap[key] ?? 'bg-muted border-border text-foreground';
}

export function BetStatsPanel() {
  const betStats = useControlRoomStore((s) => s.betStats);
  const totalAmount = betStats.reduce((s, b) => s + b.total_amount, 0);

  if (betStats.length === 0) {
    return (
      <div className="rounded-lg border p-4">
        <h3 className="text-sm font-medium mb-3">Bet Statistics</h3>
        <p className="text-xs text-muted-foreground text-center py-4">
          No betting data yet
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border p-4">
      <h3 className="text-sm font-medium mb-3">Bet Statistics</h3>
      <div className="space-y-3">
        {betStats.map((stat) => {
          const pct = totalAmount > 0 ? (stat.total_amount / totalAmount) * 100 : 0;
          return (
            <div
              key={stat.option_code}
              className={cn('rounded-lg border p-3', getColor(stat.option_code))}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-semibold">{stat.option_name}</span>
                <span className="text-xs font-mono">x{stat.odds}</span>
              </div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span>{stat.total_users} user(s)</span>
                <span className="font-semibold">
                  {stat.total_amount.toLocaleString()}
                </span>
              </div>
              <div className="w-full h-1.5 bg-black/10 rounded-full overflow-hidden">
                <div
                  className="h-full bg-current rounded-full transition-all duration-500"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-3 pt-3 border-t flex justify-between text-xs text-muted-foreground">
        <span>Total</span>
        <span className="font-semibold">{totalAmount.toLocaleString()}</span>
      </div>
    </div>
  );
}
