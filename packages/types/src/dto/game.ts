// ─── PlaceBet ────────────────────────────────────────────────────────────────

export interface PlaceBetDto {
  tableId: number;
  roundId: number;
  betOptionId: number;
  betAmount: number;
  odds?: number;
}
