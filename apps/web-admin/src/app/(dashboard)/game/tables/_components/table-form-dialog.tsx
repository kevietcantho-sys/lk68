'use client';

import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { gameApi } from '@/lib/api';
import { FormDialog } from '@/components/ui';

interface TableRow {
  id: number;
  name: string;
  gameType: string;
  minBet: number;
  maxBet: number;
  oddsTriggerDiff?: number;
  autoAdjustOdds?: number;
  [key: string]: unknown;
}

interface TableFormDialogProps {
  open: boolean;
  table: TableRow | null;
  onClose: () => void;
  onSuccess: () => void;
}

interface FormState {
  name: string;
  gameType: string;
  minBet: string;
  maxBet: string;
  oddsTriggerDiff: string;
  autoAdjustOdds: boolean;
}

const defaultForm: FormState = {
  name: '',
  gameType: 'cockfight',
  minBet: '',
  maxBet: '',
  oddsTriggerDiff: '',
  autoAdjustOdds: false,
};

export function TableFormDialog({ open, table, onClose, onSuccess }: TableFormDialogProps) {
  const [form, setForm] = useState<FormState>(defaultForm);
  const [isLoading, setIsLoading] = useState(false);
  const isEdit = !!table;

  useEffect(() => {
    if (open && table) {
      setForm({
        name: table.name || '',
        gameType: table.gameType || 'cockfight',
        minBet: table.minBet != null ? String(table.minBet) : '',
        maxBet: table.maxBet != null ? String(table.maxBet) : '',
        oddsTriggerDiff: table.oddsTriggerDiff != null ? String(table.oddsTriggerDiff) : '',
        autoAdjustOdds: table.autoAdjustOdds === 1,
      });
    } else if (open) {
      setForm(defaultForm);
    }
  }, [open, table]);

  const handleSubmit = async () => {
    if (!form.name.trim()) {
      toast.error('Name is required');
      return;
    }

    setIsLoading(true);
    try {
      if (isEdit) {
        await gameApi.updateTable({
          id: table!.id,
          name: form.name.trim(),
          minBet: form.minBet ? Number(form.minBet) : undefined,
          maxBet: form.maxBet ? Number(form.maxBet) : undefined,
          oddsTriggerDiff: form.oddsTriggerDiff ? Number(form.oddsTriggerDiff) : undefined,
          autoAdjustOdds: form.autoAdjustOdds ? 1 : 0,
        });
        toast.success('Table updated');
      } else {
        await gameApi.createTable({
          name: form.name.trim(),
          gameType: form.gameType,
          minBet: form.minBet ? Number(form.minBet) : undefined,
          maxBet: form.maxBet ? Number(form.maxBet) : undefined,
          oddsTriggerDiff: form.oddsTriggerDiff ? Number(form.oddsTriggerDiff) : undefined,
          autoAdjustOdds: form.autoAdjustOdds ? 1 : 0,
        });
        toast.success('Table created');
      }
      onSuccess();
    } catch {
      toast.error(isEdit ? 'Failed to update table' : 'Failed to create table');
    } finally {
      setIsLoading(false);
    }
  };

  const inputClass =
    'w-full h-9 px-3 text-sm rounded border border-input bg-background';

  return (
    <FormDialog
      open={open}
      onClose={onClose}
      onSubmit={handleSubmit}
      title={isEdit ? 'Edit Table' : 'Add Table'}
      isLoading={isLoading}
    >
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">
            Name <span className="text-destructive">*</span>
          </label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            className={inputClass}
            placeholder="Table name"
          />
        </div>

        {!isEdit && (
          <div>
            <label className="block text-sm font-medium mb-1">Game Type</label>
            <select
              value={form.gameType}
              onChange={(e) => setForm((p) => ({ ...p, gameType: e.target.value }))}
              className={inputClass}
            >
              <option value="cockfight">Cockfight</option>
              <option value="sicbo">Sicbo</option>
            </select>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Min Bet</label>
            <input
              type="number"
              value={form.minBet}
              onChange={(e) => setForm((p) => ({ ...p, minBet: e.target.value }))}
              className={inputClass}
              placeholder="0"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Max Bet</label>
            <input
              type="number"
              value={form.maxBet}
              onChange={(e) => setForm((p) => ({ ...p, maxBet: e.target.value }))}
              className={inputClass}
              placeholder="0"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Odds Trigger Diff</label>
          <input
            type="number"
            value={form.oddsTriggerDiff}
            onChange={(e) => setForm((p) => ({ ...p, oddsTriggerDiff: e.target.value }))}
            className={inputClass}
            placeholder="0"
          />
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="autoAdjustOdds"
            checked={form.autoAdjustOdds}
            onChange={(e) => setForm((p) => ({ ...p, autoAdjustOdds: e.target.checked }))}
            className="w-4 h-4 rounded border-input"
          />
          <label htmlFor="autoAdjustOdds" className="text-sm">
            Auto Adjust Odds
          </label>
        </div>
      </div>
    </FormDialog>
  );
}
