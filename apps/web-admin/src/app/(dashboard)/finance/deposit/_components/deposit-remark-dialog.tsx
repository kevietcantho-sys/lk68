'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import { walletApi } from '@/lib/api';
import { FormDialog } from '@/components/ui';

interface DepositRemarkDialogProps {
  open: boolean;
  orderId: number | null;
  currentRemark: string;
  onClose: () => void;
  onSuccess: () => void;
}

export function DepositRemarkDialog({
  open,
  orderId,
  currentRemark,
  onClose,
  onSuccess,
}: DepositRemarkDialogProps) {
  const [remark, setRemark] = useState(currentRemark);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (!orderId) return;
    setIsLoading(true);
    try {
      await (walletApi.updateDepositRemark({
        id: orderId,
        remark: remark.trim(),
      }) as unknown as Promise<void>);
      toast.success('Remark updated');
      onSuccess();
    } catch {
      toast.error('Failed to update remark');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <FormDialog
      open={open}
      onClose={onClose}
      onSubmit={handleSubmit}
      title="Edit Remark"
      isLoading={isLoading}
    >
      <div>
        <label className="block text-sm font-medium mb-1">Remark</label>
        <textarea
          value={remark}
          onChange={(e) => setRemark(e.target.value)}
          className="w-full h-24 px-3 py-2 text-sm rounded border border-input bg-background resize-none"
          placeholder="Enter remark..."
        />
      </div>
    </FormDialog>
  );
}
