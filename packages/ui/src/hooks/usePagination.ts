'use client';

import { useState, useMemo, useCallback } from 'react';

// ---------------------------------------------------------------------------
// Pagination state management hook
// ---------------------------------------------------------------------------

export interface UsePaginationReturn {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  offset: number;
  hasNext: boolean;
  hasPrev: boolean;
  setPage: (page: number) => void;
  setLimit: (limit: number) => void;
  setTotal: (total: number) => void;
  reset: () => void;
}

export function usePagination(defaultLimit = 10): UsePaginationReturn {
  const [page, setPageRaw] = useState(1);
  const [limit, setLimitRaw] = useState(defaultLimit);
  const [total, setTotal] = useState(0);

  const totalPages = useMemo(
    () => (limit > 0 ? Math.ceil(total / limit) : 0),
    [total, limit],
  );

  const offset = useMemo(() => (page - 1) * limit, [page, limit]);
  const hasNext = useMemo(() => page < totalPages, [page, totalPages]);
  const hasPrev = useMemo(() => page > 1, [page]);

  const setPage = useCallback((p: number) => {
    setPageRaw(Math.max(1, p));
  }, []);

  const setLimit = useCallback((l: number) => {
    setLimitRaw(Math.max(1, l));
    setPageRaw(1);
  }, []);

  const reset = useCallback(() => {
    setPageRaw(1);
    setLimitRaw(defaultLimit);
    setTotal(0);
  }, [defaultLimit]);

  return {
    page,
    limit,
    total,
    totalPages,
    offset,
    hasNext,
    hasPrev,
    setPage,
    setLimit,
    setTotal,
    reset,
  };
}
