'use client';

import { useState, useCallback } from 'react';
import dayjs from 'dayjs';
import { Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DateRangePickerProps {
  onChange: (range: { startDate: string; endDate: string }) => void;
  defaultStartDate?: string;
  defaultEndDate?: string;
  className?: string;
}

export function DateRangePicker({
  onChange,
  defaultStartDate,
  defaultEndDate,
  className,
}: DateRangePickerProps) {
  const [startDate, setStartDate] = useState(
    defaultStartDate || dayjs().subtract(6, 'day').format('YYYY-MM-DD'),
  );
  const [endDate, setEndDate] = useState(defaultEndDate || dayjs().format('YYYY-MM-DD'));

  const handleApply = useCallback(() => {
    onChange({ startDate, endDate });
  }, [startDate, endDate, onChange]);

  return (
    <div className={cn('flex items-end gap-3', className)}>
      <div className="flex flex-col gap-1">
        <label className="text-xs text-muted-foreground">Start Date</label>
        <div className="relative">
          <Calendar className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="h-9 pl-8 pr-3 text-sm rounded border border-input bg-background"
          />
        </div>
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-xs text-muted-foreground">End Date</label>
        <div className="relative">
          <Calendar className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="h-9 pl-8 pr-3 text-sm rounded border border-input bg-background"
          />
        </div>
      </div>
      <button
        onClick={handleApply}
        className="h-9 px-4 text-sm rounded bg-primary text-primary-foreground hover:bg-primary/90"
      >
        Apply
      </button>
    </div>
  );
}
