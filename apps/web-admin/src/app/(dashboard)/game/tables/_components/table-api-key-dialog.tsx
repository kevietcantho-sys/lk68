'use client';

import { useState, useEffect, useCallback } from 'react';
import { Copy, RefreshCw, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { gameApi } from '@/lib/api';
import { Modal, ConfirmDialog } from '@/components/ui';

interface TableApiKeyDialogProps {
  tableId: number;
  onClose: () => void;
}

export function TableApiKeyDialog({ tableId, onClose }: TableApiKeyDialogProps) {
  const [apiKey, setApiKey] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [showKey, setShowKey] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);

  const fetchKey = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await (gameApi.getTableApiKey(tableId) as unknown as Promise<{ apiKey: string }>);
      setApiKey(res?.apiKey || '');
    } catch {
      toast.error('Failed to fetch API key');
    } finally {
      setIsLoading(false);
    }
  }, [tableId]);

  useEffect(() => {
    fetchKey();
  }, [fetchKey]);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(apiKey);
      toast.success('API key copied');
    } catch {
      toast.error('Failed to copy');
    }
  }, [apiKey]);

  const handleReset = useCallback(async () => {
    setResetLoading(true);
    try {
      await gameApi.resetTableApiKey(tableId);
      toast.success('API key reset');
      setConfirmReset(false);
      fetchKey();
    } catch {
      toast.error('Failed to reset API key');
    } finally {
      setResetLoading(false);
    }
  }, [tableId, fetchKey]);

  const maskedKey = apiKey ? apiKey.slice(0, 8) + '••••••••••••' + apiKey.slice(-4) : '';

  return (
    <>
      <Modal open onClose={onClose} title="Table API Key" size="sm">
        {isLoading ? (
          <div className="py-8 text-center text-sm text-muted-foreground">Loading...</div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-xs text-muted-foreground mb-1">API Key</label>
              <div className="flex items-center gap-2">
                <code className="flex-1 text-sm bg-muted px-3 py-2 rounded break-all">
                  {showKey ? apiKey : maskedKey}
                </code>
                <button
                  onClick={() => setShowKey(!showKey)}
                  className="p-2 rounded hover:bg-muted"
                  title={showKey ? 'Hide' : 'Show'}
                >
                  {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
                <button
                  onClick={handleCopy}
                  className="p-2 rounded hover:bg-muted"
                  title="Copy"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            </div>

            <button
              onClick={() => setConfirmReset(true)}
              className="h-9 px-4 text-sm rounded border border-destructive text-destructive hover:bg-destructive/10 flex items-center gap-1.5"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset API Key
            </button>
          </div>
        )}
      </Modal>

      <ConfirmDialog
        open={confirmReset}
        title="Reset API Key"
        description="Are you sure you want to reset the API key? The old key will stop working immediately."
        variant="danger"
        confirmText="Reset"
        onConfirm={handleReset}
        onCancel={() => setConfirmReset(false)}
        isLoading={resetLoading}
      />
    </>
  );
}
