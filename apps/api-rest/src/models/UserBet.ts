import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, JoinColumn, ManyToOne, Index } from 'typeorm';
import { User } from './User';
import { GameRound } from './GameRound';
import { BetOption } from './BetOption';
import { Table } from './Table';

export enum BetStatus {
  PENDING = 'pending',
  WIN = 'win',
  LOSE = 'lose',
  CANCELLED = 'cancelled',
  REFUND = 'refund'
}

@Entity({ name: 'user_bets' })
@Index('idx_status', ['status'])
@Index('idx_bet_time', ['bet_time'])
export class UserBet {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', unsigned: true, comment: 'User ID' })
  user_id: number;

  @Column({ type: 'int', unsigned: true, comment: 'Table ID' })
  table_id: number;

  @Column({ type: 'int', unsigned: true, comment: 'Game round ID' })
  round_id: number;

  @Column({ type: 'int', unsigned: true, comment: 'Bet option ID' })
  bet_option_id: number;

  @Column({ type: 'decimal', precision: 10, scale: 3, comment: 'Bet amount' })
  bet_amount: number;

  @Column({ type: 'decimal', precision: 8, scale: 2, comment: 'Odds at bet time' })
  odds: number;

  @Column({ type: 'decimal', precision: 12, scale: 3, comment: 'Potential win amount' })
  potential_win: number;

  @Column({ type: 'decimal', precision: 12, scale: 3, default: 0.00, comment: 'Actual win amount' })
  actual_win: number;

  @Column({ type: 'decimal', precision: 12, scale: 3, default: 0.00, comment: 'Potential loss amount (for negative odds)' })
  potential_loss: number;

  @Column({ type: 'decimal', precision: 12, scale: 3, default: 0.00, comment: 'Actual loss amount (for negative odds)' })
  actual_loss: number;

  @Column({ type: 'enum', enum: BetStatus, default: BetStatus.PENDING, comment: 'Bet status' })
  status: BetStatus;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', comment: 'Bet time' })
  bet_time: Date;

  @Column({ type: 'timestamp', nullable: true, comment: 'Settlement time' })
  settle_time: Date;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => GameRound, round => round.userBets)
  @JoinColumn({ name: 'round_id' })
  round: GameRound;

  @ManyToOne(() => BetOption, betOption => betOption.userBets)
  @JoinColumn({ name: 'bet_option_id' })
  betOption: BetOption;

  @ManyToOne(() => Table)
  @JoinColumn({ name: 'table_id' })
  table: Table;
}
