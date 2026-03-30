import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, JoinColumn, ManyToOne, OneToMany, OneToOne, Index } from 'typeorm';
import { Table } from './Table';
import { GameHost } from './GameHost';
import { GameDealer } from './GameDealer';
import { UserBet } from './UserBet';
import { CockfightResult } from './CockfightResult';
import { SicboResult } from './SicboResult';
import { RoundBetOption } from './RoundBetOption';
import { BetOption } from './BetOption';
import { GameType } from './GameType';
import { GameRoundStatus } from 'src/constants/GameRoundStatus';

@Entity({ name: 'game_rounds' })
@Index('idx_status', ['status'])
@Index('idx_created_at', ['created_at'])
@Index('idx_round_is_deleted', ['is_deleted'])
export class GameRound {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, unique: true, comment: 'Round number' })
  round_number: string;

  @Column({ type: 'int', unsigned: true, comment: 'Table ID' })
  table_id: number;

  @Column({ type: 'int', unsigned: true, nullable: true, comment: 'Host ID' })
  host_id: number;

  @Column({ type: 'int', unsigned: true, nullable: true, comment: 'Dealer ID' })
  dealer_id: number;

  @Column({ length: 20, comment: 'Game type code' })
  game_type_code: string;

  @Column({ type: 'enum', enum: GameRoundStatus, default: GameRoundStatus.WAITING, comment: 'Round status' })
  status: GameRoundStatus;

  @Column({ type: 'tinyint', default: 0, comment: 'Is betting paused' })
  is_paused: number;

  @Column({ type: 'timestamp', nullable: true, comment: 'Betting start time' })
  bet_start_time: Date;

  @Column({ type: 'timestamp', nullable: true, comment: 'Betting end time' })
  bet_end_time: Date;

  @Column({ type: 'timestamp', nullable: true, comment: 'Game start time' })
  game_start_time: Date;

  @Column({ type: 'timestamp', nullable: true, comment: 'Game end time' })
  game_end_time: Date;

  @Column({ type: 'timestamp', nullable: true, comment: 'Finish time (when result is set)' })
  finish_time: Date;

  @Column({ type: 'tinyint', default: 0, comment: 'Is settled' })
  is_settled: number;

  @Column({ type: 'tinyint', default: 0, comment: 'Is refunded' })
  is_refunded: number;

  @Column({ type: 'tinyint', default: 0, comment: 'Soft delete: 0=not deleted, 1=deleted' })
  is_deleted: number;

  @Column({ type: 'timestamp', nullable: true, comment: 'Settle time' })
  settle_time: Date;

  @Column({ type: 'timestamp', nullable: true, comment: 'Refund completion time' })
  refund_time: Date;

  @Column({ type: 'json', nullable: true, comment: 'Game result data' })
  result_data: any;

  @Column({ type: 'varchar', length: 255, nullable: true, comment: 'Video replay URL' })
  video_url: string;

  @Column({ type: 'decimal', precision: 15, scale: 3, default: 0.00, comment: 'Total bet amount' })
  total_bet_amount: number;

  @Column({ type: 'decimal', precision: 15, scale: 3, default: 0.00, comment: 'Total win amount' })
  total_win_amount: number;

  @Column({ type: 'decimal', precision: 15, scale: 3, default: 0.00, comment: 'Total loss amount' })
  total_loss_amount: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Table, table => table.gameRounds)
  @JoinColumn({ name: 'table_id' })
  table: Table;

  @ManyToOne(() => GameType, gameType => gameType.gameRounds)
  @JoinColumn({ name: 'game_type_code', referencedColumnName: 'code' })
  gameType: GameType;

  @ManyToOne(() => GameHost)
  @JoinColumn({ name: 'host_id' })
  host: GameHost;

  @ManyToOne(() => GameDealer)
  @JoinColumn({ name: 'dealer_id' })
  dealer: GameDealer;

  @OneToMany(() => UserBet, userBet => userBet.round)
  userBets: UserBet[];

  @OneToMany(() => RoundBetOption, roundBetOption => roundBetOption.round)
  roundBetOptions: RoundBetOption[];

  @OneToOne(() => CockfightResult, cockfightResult => cockfightResult.round)
  cockfightResult: CockfightResult;

  @OneToOne(() => SicboResult, sicboResult => sicboResult.round)
  sicboResult: SicboResult;

  betOptions?: BetOption[];
}
export { GameRoundStatus };
