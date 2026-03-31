'use client';

import { cn } from '@/lib/utils';

interface BettingTimerProps {
  countdown: number;
  isActive: boolean;
  totalDuration?: number;
}

export function BettingTimer({
  countdown,
  isActive,
  totalDuration = 30,
}: BettingTimerProps) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const progress = isActive ? countdown / totalDuration : 0;
  const dashOffset = circumference * (1 - progress);
  const isUrgent = isActive && countdown <= 5;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className={cn('relative w-32 h-32', isUrgent && 'animate-pulse')}>
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            className="text-muted/30"
          />
          <circle
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={dashOffset}
            className={cn(
              'transition-all duration-1000 ease-linear',
              isUrgent ? 'text-red-500' : 'text-primary',
            )}
            stroke="currentColor"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className={cn(
              'text-3xl font-bold tabular-nums',
              isUrgent && 'text-red-500',
            )}
          >
            {isActive ? countdown : '--'}
          </span>
        </div>
      </div>
      <span className="text-xs text-muted-foreground">
        {isActive ? 'Betting Open' : 'Waiting'}
      </span>
    </div>
  );
}
