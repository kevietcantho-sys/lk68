'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import { walletApi } from '@/lib/api';
import { Modal } from '@/components/ui';

interface WithdrawRow {
  id: number;
  order_no: string;
  user_id: number;
  username: string;
  amount: number;
  bank_name: string;
  bank_account: string;
  status: string;
  remark: string;
  created_at: string;
  [key: string]: unknown;
}

interface WithdrawReviewDialogProps {
  open: boolean;
  order: WithdrawRow | null;
  onClose: () => void;
  onSuccess: () => void;
}

export function WithdrawReviewDialog({
  open,
  order,
  onClose,
  onSuccess,
}: WithdrawReviewDialogProps) {
  const [remark, setRemark] = useState('');
  const [approveLoading, setApproveLoading] = useState(false);
  const [rejectLoading, setRejectLoading] = useState(false);

  const isLoading = approveLoading || rejectLoading;

  const handleAction = async (action: 'pass' | 'canceled') => {
    if (!order) return;
    const setLoading = action === 'pass' ? setApproveLoading : setRejectLoading;
    setLoading(true);
    try {
      await (walletApi.reviewWithdrawOrder({
        order_no: order.order_no,
        action,
        remark: remark.trim() || undefined,
      }) as unknown as Promise<void>);
      toast.success(action === 'pass' ? 'Order approved' : 'Order rejected');
      onSuccess();
    } catch {
      toast.error(`Failed to ${action === 'pass' ? 'approve' : 'reject'} order`);
    } finally {
      setLoading(false);
    }
  };

  if (!order) return null;

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Review Withdrawal"
      size="md"
      footer={
        <>
          <button
            onClick={onClose}
            disabled={isLoading}
            className="px-4 py-2 text-sm rounded border border-border hover:bg-muted disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            onClick={() => handleAction('canceled')}
            disabled={isLoading}
            className="px-4 py-2 text-sm rounded bg-destructive text-white hover:bg-destructive/90 disabled:opacity-50"
          >
            {rejectLoading ? 'Loading...' : 'Reject'}
          </button>
          <button
            onClick={() => handleAction('pass')}
            disabled={isLoading}
            className="px-4 py-2 text-sm rounded bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
          >
            {approveLoading ? 'Loading...' : 'Approve'}
          </button>
        </>
      }
    >
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <span className="text-muted-foreground">Order No:</span>
            <p className="font-medium">{order.order_no}</p>
          </div>
          <div>
            <span className="text-muted-foreground">User:</span>
            <p className="font-medium">{order.username} (#{order.user_id})</p>
          </div>
          <div>
            <span className="text-muted-foreground">Amount:</span>
            <p className="font-medium">{Number(order.amount).toLocaleString()}</p>
          </div>
          <div>
            <span className="text-muted-foreground">Bank:</span>
            <p className="font-medium">{order.bank_name}</p>
          </div>
          <div className="col-span-2">
            <span className="text-muted-foreground">Account:</span>
            <p className="font-medium">{order.bank_account}</p>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Remark</label>
          <textarea
            value={remark}
            onChange={(e) => setRemark(e.target.value)}
            className="w-full h-20 px-3 py-2 text-sm rounded border border-input bg-background resize-none"
            placeholder="Optional remark..."
          />
        </div>
      </div>
    </Modal>
  );
}
