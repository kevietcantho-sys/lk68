'use client';

import { useState, useCallback } from 'react';
import { Search, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SearchField {
  key: string;
  label: string;
  type?: 'text' | 'select';
  options?: { value: string; label: string }[];
  placeholder?: string;
}

interface SearchBarProps {
  fields: SearchField[];
  onSearch: (filters: Record<string, string>) => void;
  onReset?: () => void;
  className?: string;
}

export function SearchBar({ fields, onSearch, onReset, className }: SearchBarProps) {
  const [values, setValues] = useState<Record<string, string>>({});

  const handleChange = useCallback((key: string, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
  }, []);

  const handleSearch = useCallback(() => {
    const filters: Record<string, string> = {};
    for (const [k, v] of Object.entries(values)) {
      if (v.trim()) filters[k] = v.trim();
    }
    onSearch(filters);
  }, [values, onSearch]);

  const handleReset = useCallback(() => {
    setValues({});
    onReset?.();
  }, [onReset]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Enter') handleSearch();
    },
    [handleSearch],
  );

  return (
    <div className={cn('flex flex-wrap items-end gap-3', className)}>
      {fields.map((field) => (
        <div key={field.key} className="flex flex-col gap-1">
          <label className="text-xs text-muted-foreground">{field.label}</label>
          {field.type === 'select' ? (
            <select
              value={values[field.key] || ''}
              onChange={(e) => handleChange(field.key, e.target.value)}
              className="h-9 px-3 text-sm rounded border border-input bg-background min-w-[140px]"
            >
              <option value="">All</option>
              {field.options?.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          ) : (
            <input
              type="text"
              value={values[field.key] || ''}
              onChange={(e) => handleChange(field.key, e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={field.placeholder || field.label}
              className="h-9 px-3 text-sm rounded border border-input bg-background min-w-[160px]"
            />
          )}
        </div>
      ))}
      <div className="flex gap-2">
        <button
          onClick={handleSearch}
          className="h-9 px-4 text-sm rounded bg-primary text-primary-foreground hover:bg-primary/90 flex items-center gap-1.5"
        >
          <Search className="w-3.5 h-3.5" />
          Search
        </button>
        <button
          onClick={handleReset}
          className="h-9 px-3 text-sm rounded border border-input hover:bg-muted flex items-center gap-1.5"
        >
          <X className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>
    </div>
  );
}
