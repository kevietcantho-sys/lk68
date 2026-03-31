'use client';

import { useState } from 'react';
import { useApiQuery } from '@lk68/ui';
import dayjs from 'dayjs';
import { gameApi } from '@/lib/api';
import { Modal, StatusBadge } from '@/components/ui';
import { cn } from '@/lib/utils';

interface RoundDetail {
  id: number;
  round_number: string;
  table_name: string;
  tableId: number;
  gameType: string;
  status: string;
  total_bet: number;
  total_payout: number;
  video_url: string | null;
  created_at: string;
  updated_at: string;
  result?: {
    winner?: string;
    dice1?: number;
    dice2?: number;
    dice3?: number;
  };
  [key: string]: unknown;
}

interface BetStat {
  bet_option_name: string;
  bet_option_code: string;
  total_amount: number;
  bet_count: number;
  odds: number;
  [key: string]: unknown;
}

interface RoundDetailDialogProps {
  roundId: number;
  onClose: () => void;
}

const statusVariantMap: Record<string, 'default' | 'info' | 'warning' | 'success' | 'danger'> = {
  waiting: 'default',
  betting: 'info',
  running: 'warning',
  finished: 'success',
  cancelled: 'danger',
};

export function RoundDetailDialog({ roundId, onClose }: RoundDetailDialogProps) {
  const [tab, setTab] = useState<'detail' | 'bets'>('detail');

  const { data: detail, isLoading: detailLoading } = useApiQuery(
    () => gameApi.getRoundDetail(roundId) as unknown as Promise<RoundDetail>,
    [roundId],
  );

  const { data: betStats, isLoading: statsLoading } = useApiQuery(
    () => gameApi.getRoundBetStats(roundId) as unknown as Promise<BetStat[]>,
    [roundId],
  );

  const renderResult = () => {
    if (!detail?.result) return '-';
    if (detail.gameType === 'cockfight') {
      return detail.result.winner || '-';
    }
    if (detail.gameType === 'sicbo') {
      const { dice1, dice2, dice3 } = detail.result;
      return dice1 != null ? `${dice1} - ${dice2} - ${dice3}` : '-';
    }
    return JSON.stringify(detail.result);
  };

  return (
    <Modal open onClose={onClose} title={`Round #${detail?.round_number ?? roundId}`} size="lg">
      <div className="flex gap-2 mb-4 border-b border-border">
        {(['detail', 'bets'] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              'px-4 py-2 text-sm capitalize border-b-2 -mb-px transition-colors',
              tab === t
                ? 'border-primary text-foreground font-medium'
                : 'border-transparent text-muted-foreground hover:text-foreground',
            )}
          >
            {t === 'bets' ? 'Bet Stats' : 'Detail'}
          </button>
        ))}
      </div>

      {tab === 'detail' && (
        <>
          {detailLoading ? (
            <div className="py-8 text-center text-sm text-muted-foreground">Loading...</div>
          ) : detail ? (
            <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
              <InfoRow label="Round #" value={detail.round_number} />
              <InfoRow label="Table" value={detail.table_name} />
              <InfoRow
                label="Status"
                value={
                  <StatusBadge status={detail.status} variantMap={statusVariantMap} />
                }
              />
              <InfoRow label="Game Type" value={detail.gameType} />
              <InfoRow label="Result" value={renderResult()} />
              <InfoRow label="Total Bet" value={Number(detail.total_bet || 0).toLocaleString()} />
              <InfoRow label="Total Payout" value={Number(detail.total_payout || 0).toLocaleString()} />
              <InfoRow
                label="Video URL"
                value={
                  detail.video_url ? (
                    <a
                      href={detail.video_url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-primary underline truncate max-w-[200px] inline-block"
                    >
                      {detail.video_url}
                    </a>
                  ) : (
                    '-'
                  )
                }
              />
              <InfoRow
                label="Created"
                value={detail.created_at ? dayjs(detail.created_at).format('YYYY-MM-DD HH:mm:ss') : '-'}
              />
              <InfoRow
                label="Updated"
                value={detail.updated_at ? dayjs(detail.updated_at).format('YYYY-MM-DD HH:mm:ss') : '-'}
              />
            </div>
          ) : (
            <div className="py-8 text-center text-sm text-muted-foreground">Not found</div>
          )}
        </>
      )}

      {tab === 'bets' && (
        <>
          {statsLoading ? (
            <div className="py-8 text-center text-sm text-muted-foreground">Loading...</div>
          ) : betStats && betStats.length > 0 ? (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-3 py-2 text-left font-medium text-muted-foreground">Option</th>
                  <th className="px-3 py-2 text-left font-medium text-muted-foreground">Code</th>
                  <th className="px-3 py-2 text-right font-medium text-muted-foreground">Odds</th>
                  <th className="px-3 py-2 text-right font-medium text-muted-foreground">Bets</th>
                  <th className="px-3 py-2 text-right font-medium text-muted-foreground">Total Amount</th>
                </tr>
              </thead>
              <tbody>
                {betStats.map((stat, i) => (
                  <tr key={i} className="border-b border-border">
                    <td className="px-3 py-2">{stat.bet_option_name}</td>
                    <td className="px-3 py-2">{stat.bet_option_code}</td>
                    <td className="px-3 py-2 text-right">{stat.odds}</td>
                    <td className="px-3 py-2 text-right">{stat.bet_count}</td>
                    <td className="px-3 py-2 text-right">{Number(stat.total_amount).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="py-8 text-center text-sm text-muted-foreground">No bet stats</div>
          )}
        </>
      )}
    </Modal>
  );
}

function InfoRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <span className="text-muted-foreground">{label}:</span>{' '}
      <span className="font-medium">{value}</span>
    </div>
  );
}
