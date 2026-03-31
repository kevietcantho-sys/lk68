import { create } from 'zustand';

export interface RoundInfo {
  id: number;
  round_number: string;
  status: string;
  table_id: number;
  game_type: string;
  [key: string]: unknown;
}

export interface BetStat {
  option_name: string;
  option_code: string;
  total_amount: number;
  total_users: number;
  odds: number;
}

interface ControlRoomState {
  currentTableId: number | null;
  currentRound: RoundInfo | null;
  betStats: BetStat[];
  countdown: number;
  isCountingDown: boolean;
  recentRounds: RoundInfo[];

  setCurrentTableId: (id: number | null) => void;
  setCurrentRound: (round: RoundInfo | null) => void;
  setBetStats: (stats: BetStat[]) => void;
  setCountdown: (value: number) => void;
  setIsCountingDown: (value: boolean) => void;
  addRecentRound: (round: RoundInfo) => void;
  reset: () => void;
}

export const useControlRoomStore = create<ControlRoomState>((set) => ({
  currentTableId: null,
  currentRound: null,
  betStats: [],
  countdown: 0,
  isCountingDown: false,
  recentRounds: [],

  setCurrentTableId: (id) => set({ currentTableId: id }),
  setCurrentRound: (round) => set({ currentRound: round }),
  setBetStats: (stats) => set({ betStats: stats }),
  setCountdown: (value) => set({ countdown: value }),
  setIsCountingDown: (value) => set({ isCountingDown: value }),
  addRecentRound: (round) =>
    set((state) => ({
      recentRounds: [round, ...state.recentRounds].slice(0, 10),
    })),
  reset: () =>
    set({
      currentRound: null,
      betStats: [],
      countdown: 0,
      isCountingDown: false,
      recentRounds: [],
    }),
}));
