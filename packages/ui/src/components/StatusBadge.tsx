import type { CSSProperties } from 'react';

// ---------------------------------------------------------------------------
// Status indicator badge
// ---------------------------------------------------------------------------

export type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'default';

const variantColors: Record<BadgeVariant, { bg: string; text: string }> = {
  success: { bg: '#16a34a20', text: '#22c55e' },
  warning: { bg: '#eab30820', text: '#eab308' },
  danger: { bg: '#ef444420', text: '#ef4444' },
  info: { bg: '#3b82f620', text: '#3b82f6' },
  default: { bg: '#6b728020', text: '#9ca3af' },
};

export interface StatusBadgeProps {
  /** Status text to display */
  status: string;
  /** Color variant (default: 'default') */
  variant?: BadgeVariant;
  /** Custom variant map: status string -> variant */
  variantMap?: Record<string, BadgeVariant>;
  /** Additional CSS class */
  className?: string;
}

export function StatusBadge({
  status,
  variant,
  variantMap,
  className,
}: StatusBadgeProps) {
  const resolvedVariant =
    variant ?? variantMap?.[status] ?? 'default';

  const colors = variantColors[resolvedVariant];

  const style: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    padding: '2px 8px',
    borderRadius: 9999,
    fontSize: 12,
    fontWeight: 500,
    lineHeight: '18px',
    backgroundColor: colors.bg,
    color: colors.text,
  };

  return (
    <span className={className} style={style}>
      {status}
    </span>
  );
}
