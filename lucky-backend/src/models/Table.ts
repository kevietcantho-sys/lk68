import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, JoinColumn, ManyToOne, OneToMany, Index } from 'typeorm';
import { GameType } from './GameType';
import { TableDealer } from './TableDealer';
import { TableHost } from './TableHost';
import { GameRound } from './GameRound';
import { LiveRoom } from './LiveRoom';
import { BetOption } from './BetOption';
import { TableBetOption } from './TableBetOption';

@Entity({ name: 'tables' })
@Index('idx_status_live', ['status'])
export class Table {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100, comment: 'Table name' })
  name: string;

  @Column({ length: 20, comment: 'Game type code' })
  game_type_code: string;

  @Column({ type: 'timestamp', nullable: true, default: null, comment: 'Live/game start time' })
  started_at: Date;

  @Column({ type: 'timestamp', nullable: true, default: null, comment: 'Live/game end time' })
  ended_at: Date;

  @Column({ type: 'decimal', precision: 10, scale: 3, default: 1.00, comment: 'Minimum bet amount' })
  min_bet: number;

  @Column({ type: 'decimal', precision: 10, scale: 3, default: 10000.00, comment: 'Maximum bet amount' })
  max_bet: number;

  @Column({ type: 'decimal', precision: 10, scale: 3, default: 5000.00, comment: 'Diff threshold for auto odds adjustment' })
  odds_trigger_diff: number;

  @Column({ type: 'tinyint', default: 1, comment: 'Enable auto odds adjustment: 1=enabled, 0=disabled' })
  auto_adjust_odds: number;

  @Column({ type: 'tinyint', default: 1, comment: 'Status: 0=online, 1=offline' })
  status: number;

  @Column({ type: 'tinyint', default: 0, comment: 'Online status: 0=offline, 1=online' })
  online_status: number;

  @Column({ type: 'tinyint', default: 0, comment: 'Soft delete: 0=not deleted, 1=deleted' })
  is_deleted: number;

  @Column({ length: 64, nullable: true, comment: 'API Key for external integration' })
  api_key: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => GameType, gameType => gameType.gameRounds)
  @JoinColumn({ name: 'game_type_code', referencedColumnName: 'code' })
  gameType: GameType;

  @OneToMany(() => TableDealer, tableDealer => tableDealer.table)
  tableDealers: TableDealer[];

  @OneToMany(() => TableHost, tableHost => tableHost.table)
  tableHosts: TableHost[];

  @OneToMany(() => GameRound, gameRound => gameRound.table)
  gameRounds: GameRound[];

  @OneToMany(() => LiveRoom, liveRoom => liveRoom.table)
  liveRooms: LiveRoom[];

  @OneToMany(() => BetOption, betOption => betOption.table)
  betOptions: BetOption[];

  @OneToMany(() => TableBetOption, tableBetOption => tableBetOption.table)
  tableBetOptions: TableBetOption[];
}
