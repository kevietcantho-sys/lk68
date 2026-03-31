'use client';

import { useState, useCallback } from 'react';
import dayjs from 'dayjs';
import {
  ResponsiveContainer,
  BarChart,
  LineChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { useApiQuery } from '@lk68/ui';
import { DataTable, Column, PageHeader, DateRangePicker } from '@/components/ui';

interface DateRange {
  startDate: string;
  endDate: string;
}

interface ReportPageLayoutProps<T extends Record<string, unknown>> {
  title: string;
  description: string;
  fetchData: (range: DateRange) => Promise<T[]>;
  chartType: 'bar' | 'line';
  dataKey: string;
  color: string;
  columns: Column<T>[];
}

export function ReportPageLayout<T extends Record<string, unknown>>({
  title,
  description,
  fetchData,
  chartType,
  dataKey,
  color,
  columns,
}: ReportPageLayoutProps<T>) {
  const [dateRange, setDateRange] = useState<DateRange>({
    startDate: dayjs().subtract(6, 'day').format('YYYY-MM-DD'),
    endDate: dayjs().format('YYYY-MM-DD'),
  });

  const { data, isLoading } = useApiQuery<T[]>(
    () => fetchData(dateRange) as unknown as Promise<T[]>,
    [dateRange.startDate, dateRange.endDate],
  );

  const handleDateChange = useCallback((range: { startDate: string; endDate: string }) => {
    setDateRange(range);
  }, []);

  const chartData = data || [];

  const tooltipStyle = {
    backgroundColor: 'hsl(var(--card))',
    border: '1px solid hsl(var(--border))',
    borderRadius: '8px',
    fontSize: '12px',
  };

  return (
    <div className="p-6 space-y-4">
      <PageHeader title={title} description={description} />

      <DateRangePicker
        onChange={handleDateChange}
        defaultStartDate={dateRange.startDate}
        defaultEndDate={dateRange.endDate}
      />

      <div className="bg-card rounded-lg border border-border p-5">
        <div className="h-[300px]">
          {isLoading ? (
            <div className="w-full h-full bg-muted/30 rounded animate-pulse" />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              {chartType === 'bar' ? (
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey={dataKey} fill={color} radius={[4, 4, 0, 0]} />
                </BarChart>
              ) : (
                <LineChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Line
                    type="monotone"
                    dataKey={dataKey}
                    stroke={color}
                    strokeWidth={2}
                    dot={{ r: 3 }}
                    activeDot={{ r: 5 }}
                  />
                </LineChart>
              )}
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <DataTable
        columns={columns}
        data={chartData}
        isLoading={isLoading}
        rowKey={(row, i) => (row as Record<string, unknown>).date as string || String(i)}
      />
    </div>
  );
}
