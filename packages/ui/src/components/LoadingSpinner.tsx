import type { CSSProperties } from 'react';

// ---------------------------------------------------------------------------
// CSS-only loading spinner
// ---------------------------------------------------------------------------

export interface LoadingSpinnerProps {
  /** Diameter in pixels (default: 24) */
  size?: number;
  /** Additional CSS class */
  className?: string;
}

const spinnerKeyframes = `
@keyframes lk68-spin {
  to { transform: rotate(360deg); }
}`;

export function LoadingSpinner({ size = 24, className }: LoadingSpinnerProps) {
  const style: CSSProperties = {
    width: size,
    height: size,
    border: `${Math.max(2, size / 8)}px solid rgba(255, 255, 255, 0.2)`,
    borderTopColor: 'currentColor',
    borderRadius: '50%',
    animation: 'lk68-spin 0.6s linear infinite',
    display: 'inline-block',
  };

  return (
    <>
      <style>{spinnerKeyframes}</style>
      <span
        role="status"
        aria-label="Loading"
        className={className}
        style={style}
      />
    </>
  );
}
