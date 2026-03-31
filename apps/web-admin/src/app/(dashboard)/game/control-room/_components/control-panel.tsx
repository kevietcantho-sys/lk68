'use client';

import { RoundControls } from './round-controls';
import { BetStatsPanel } from './bet-stats-panel';
import { RoundHistory } from './round-history';

export function ControlPanel() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {/* Left — round controls + live stream placeholder */}
      <div className="lg:col-span-2 space-y-4">
        <RoundControls />
        <div className="rounded-lg border bg-muted/50 flex items-center justify-center aspect-video">
          <span className="text-sm text-muted-foreground">
            Live Stream Preview
          </span>
        </div>
      </div>

      {/* Right — bet stats + recent rounds */}
      <div className="space-y-4">
        <BetStatsPanel />
        <RoundHistory />
      </div>
    </div>
  );
}
