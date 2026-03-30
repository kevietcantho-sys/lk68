import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, JoinColumn, ManyToOne, OneToMany, Index } from 'typeorm';
import { GameType } from './GameType';
import { UserBet } from './UserBet';
import { RoundBetOption } from './RoundBetOption';
import { Table } from './Table';

@Entity({ name: 'bet_options' })
@Index('idx_bet_type', ['bet_type'])
export class BetOption {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 20, comment: 'Game type code' })
  game_type_code: string;

  @Column({ length: 50, comment: 'Bet type (winner, big_small, total_points, etc.)' })
  bet_type: string;

  @Column({ length: 100, comment: 'Bet value (meron, big, 7, 1-2, etc.)' })
  bet_value: string;

  @Column({ length: 100, comment: 'Display name' })
  name: string;

  @Column({ type: 'decimal', precision: 8, scale: 2, comment: 'Odds' })
  odds: number;

  @Column({ length: 255, nullable: true, comment: 'Description' })
  description: string;

  @Column({ type: 'int', default: 0, comment: 'Sort order' })
  sort_order: number;

  @Column({ type: 'tinyint', default: 1, comment: 'Status: 0=disabled, 1=enabled' })
  status: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => GameType, gameType => gameType.betOptions)
  @JoinColumn({ name: 'game_type_code', referencedColumnName: 'code' })
  gameType: GameType;

  @OneToMany(() => UserBet, userBet => userBet.betOption)
  userBets: UserBet[];

  @OneToMany(() => RoundBetOption, roundBetOption => roundBetOption.betOption)
  roundBetOptions: RoundBetOption[];

  @ManyToOne(() => Table, table => table.betOptions)
  @JoinColumn({ name: 'game_type_code', referencedColumnName: 'game_type_code' })
  table: Table;
}
