export interface AdminCreateTableDto {
  name: string;
  gameType: string;
  minBet: number;
  maxBet: number;
  status?: number;
  oddsTriggerDiff?: number;
  autoAdjustOdds?: number;
}

export interface AdminUpdateTableDto {
  id: number;
  name?: string;
  minBet?: number;
  maxBet?: number;
  oddsTriggerDiff?: number;
  autoAdjustOdds?: number;
}

export interface AdminUpdateTableStatusDto {
  id: number;
  online_status?: number;
  status?: number;
}

export interface AdminTableListParams {
  gameType?: string;
  status?: string;
  name?: string;
}
