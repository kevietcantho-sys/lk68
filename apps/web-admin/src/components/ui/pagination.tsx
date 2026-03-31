'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { UsePaginationReturn } from '@lk68/ui';
import { cn } from '@/lib/utils';

interface PaginationProps {
  pagination: UsePaginationReturn;
  className?: string;
}

export function Pagination({ pagination, className }: PaginationProps) {
  const { page, totalPages, total, hasPrev, hasNext, setPage } = pagination;

  if (total === 0) return null;

  const pages = getVisiblePages(page, totalPages);

  return (
    <div className={cn('flex items-center justify-between px-4 py-3', className)}>
      <span className="text-sm text-muted-foreground">
        Total: {total}
      </span>
      <div className="flex items-center gap-1">
        <button
          onClick={() => setPage(page - 1)}
          disabled={!hasPrev}
          className="p-1.5 rounded hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        {pages.map((p, i) =>
          p === '...' ? (
            <span key={`ellipsis-${i}`} className="px-2 text-muted-foreground">...</span>
          ) : (
            <button
              key={p}
              onClick={() => setPage(p as number)}
              className={cn(
                'min-w-[32px] h-8 rounded text-sm',
                p === page
                  ? 'bg-primary text-primary-foreground font-medium'
                  : 'hover:bg-muted',
              )}
            >
              {p}
            </button>
          ),
        )}
        <button
          onClick={() => setPage(page + 1)}
          disabled={!hasNext}
          className="p-1.5 rounded hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

function getVisiblePages(current: number, total: number): (number | '...')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);

  const pages: (number | '...')[] = [1];

  if (current > 3) pages.push('...');

  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  for (let i = start; i <= end; i++) pages.push(i);

  if (current < total - 2) pages.push('...');

  pages.push(total);
  return pages;
}
