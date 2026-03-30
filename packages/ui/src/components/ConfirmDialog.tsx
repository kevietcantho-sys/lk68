'use client';

import { useEffect, useRef, type CSSProperties } from 'react';

// ---------------------------------------------------------------------------
// Confirmation dialog (native <dialog> element)
// ---------------------------------------------------------------------------

export interface ConfirmDialogProps {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'default' | 'danger';
}

const overlayStyle: CSSProperties = {
  position: 'fixed',
  inset: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 9999,
};

const dialogBoxStyle: CSSProperties = {
  backgroundColor: '#1e1f25',
  color: '#e5e7eb',
  borderRadius: 12,
  padding: 24,
  minWidth: 320,
  maxWidth: 440,
  border: '1px solid rgba(255,255,255,0.1)',
};

const titleStyle: CSSProperties = {
  margin: 0,
  fontSize: 18,
  fontWeight: 600,
  marginBottom: 8,
};

const descStyle: CSSProperties = {
  margin: 0,
  fontSize: 14,
  color: '#9ca3af',
  marginBottom: 20,
};

const btnRowStyle: CSSProperties = {
  display: 'flex',
  justifyContent: 'flex-end',
  gap: 8,
};

const baseBtnStyle: CSSProperties = {
  padding: '8px 16px',
  borderRadius: 6,
  border: 'none',
  cursor: 'pointer',
  fontSize: 14,
  fontWeight: 500,
};

export function ConfirmDialog({
  open,
  onConfirm,
  onCancel,
  title = 'Confirm',
  description,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'default',
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Close on Escape
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (e: Event) => {
      e.preventDefault();
      onCancel();
    };

    dialog.addEventListener('cancel', handleCancel);
    return () => dialog.removeEventListener('cancel', handleCancel);
  }, [onCancel]);

  if (!open) return null;

  const confirmBtnStyle: CSSProperties = {
    ...baseBtnStyle,
    backgroundColor: variant === 'danger' ? '#ef4444' : '#3b82f6',
    color: '#fff',
  };

  const cancelBtnStyle: CSSProperties = {
    ...baseBtnStyle,
    backgroundColor: 'rgba(255,255,255,0.1)',
    color: '#e5e7eb',
  };

  return (
    <dialog
      ref={dialogRef}
      style={{
        padding: 0,
        border: 'none',
        background: 'transparent',
        maxWidth: '100vw',
        maxHeight: '100vh',
      }}
    >
      <div style={overlayStyle} onClick={onCancel}>
        <div style={dialogBoxStyle} onClick={(e) => e.stopPropagation()}>
          <h2 style={titleStyle}>{title}</h2>
          {description && <p style={descStyle}>{description}</p>}
          <div style={btnRowStyle}>
            <button type="button" style={cancelBtnStyle} onClick={onCancel}>
              {cancelText}
            </button>
            <button type="button" style={confirmBtnStyle} onClick={onConfirm}>
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
