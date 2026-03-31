'use client';

import { cn } from '@/lib/utils';

type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'default';

const variantStyles: Record<BadgeVariant, string> = {
  success: 'bg-emerald-100 text-emerald-700',
  warning: 'bg-amber-100 text-amber-700',
  danger: 'bg-red-100 text-red-700',
  info: 'bg-blue-100 text-blue-700',
  default: 'bg-gray-100 text-gray-700',
};

interface StatusBadgeProps {
  status: string;
  variant?: BadgeVariant;
  variantMap?: Record<string, BadgeVariant>;
  className?: string;
}

export function StatusBadge({ status, variant, variantMap, className }: StatusBadgeProps) {
  const resolvedVariant = variant || variantMap?.[status] || 'default';
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium',
        variantStyles[resolvedVariant],
        className,
      )}
    >
      {status}
    </span>
  );
}
