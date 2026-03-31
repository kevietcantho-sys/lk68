'use client';

import { useState } from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { useApiQuery } from '@lk68/ui';
import { dashboardApi } from '@/lib/api';
import { cn } from '@/lib/utils';

interface OnlineDataPoint {
  time: string;
  count: number;
}

export function OnlineUsersChart() {
  const [mode, setMode] = useState<'hours' | 'days'>('hours');
  const { data, isLoading } = useApiQuery<OnlineDataPoint[]>(
    () => dashboardApi.getOnlineUsersTrend(mode === 'hours' ? { hours: 24 } : { days: 7 }) as unknown as Promise<OnlineDataPoint[]>,
    [mode],
  );

  return (
    <div className="bg-card rounded-lg border border-border p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">Online Users</h3>
        <div className="flex gap-1">
          {(['hours', 'days'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={cn(
                'px-3 py-1 text-xs rounded',
                mode === m ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-muted/80',
              )}
            >
              {m === 'hours' ? '24H' : '7D'}
            </button>
          ))}
        </div>
      </div>
      <div className="h-[280px]">
        {isLoading ? (
          <div className="w-full h-full bg-muted/30 rounded animate-pulse" />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="time" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
              />
              <Area
                type="monotone"
                dataKey="count"
                stroke="hsl(var(--primary))"
                fill="hsl(var(--primary) / 0.1)"
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
