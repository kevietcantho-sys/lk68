'use client';

import { useControlRoomStore } from '@/stores/control-room';
import { StatusBadge } from '@/components/ui';

const statusVariantMap: Record<string, 'default' | 'info' | 'warning' | 'success' | 'danger'> = {
  waiting: 'default',
  betting: 'info',
  running: 'warning',
  finished: 'success',
  cancelled: 'danger',
};

export function RoundHistory() {
  const recentRounds = useControlRoomStore((s) => s.recentRounds);

  return (
    <div className="rounded-lg border p-4">
      <h3 className="text-sm font-medium mb-3">Recent Rounds</h3>
      {recentRounds.length === 0 ? (
        <p className="text-xs text-muted-foreground text-center py-4">
          No rounds yet
        </p>
      ) : (
        <ul className="space-y-2">
          {recentRounds.map((r) => (
            <li
              key={r.id}
              className="flex items-center justify-between text-sm border-b last:border-0 pb-2 last:pb-0"
            >
              <span className="font-mono text-xs">{r.round_number}</span>
              <StatusBadge status={r.status} variantMap={statusVariantMap} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
