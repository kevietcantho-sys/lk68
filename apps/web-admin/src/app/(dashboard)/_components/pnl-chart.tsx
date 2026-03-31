'use client';

import { useState } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { useApiQuery } from '@lk68/ui';
import { dashboardApi } from '@/lib/api';
import { cn } from '@/lib/utils';

interface PnlDataPoint {
  date: string;
  pnl: number;
}

export function PnlChart() {
  const [days, setDays] = useState(7);
  const { data, isLoading } = useApiQuery<PnlDataPoint[]>(
    () => dashboardApi.getPnlTrend(days) as unknown as Promise<PnlDataPoint[]>,
    [days],
  );

  return (
    <div className="bg-card rounded-lg border border-border p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold">P&L Trend</h3>
        <div className="flex gap-1">
          {[7, 30].map((d) => (
            <button
              key={d}
              onClick={() => setDays(d)}
              className={cn(
                'px-3 py-1 text-xs rounded',
                days === d ? 'bg-primary text-primary-foreground' : 'bg-muted hover:bg-muted/80',
              )}
            >
              {d}D
            </button>
          ))}
        </div>
      </div>
      <div className="h-[280px]">
        {isLoading ? (
          <div className="w-full h-full bg-muted/30 rounded animate-pulse" />
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data || []}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
              />
              <Line
                type="monotone"
                dataKey="pnl"
                stroke="hsl(var(--primary))"
                strokeWidth={2}
                dot={{ r: 3 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
