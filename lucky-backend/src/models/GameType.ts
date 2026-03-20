import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Table } from './Table';
import { BetOption } from './BetOption';
import { GameRound } from './GameRound';

@Entity({ name: 'game_types' })
export class GameType {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, comment: 'Game name' })
  name: string;

  @Column({ length: 20, unique: true, comment: 'Game code' })
  code: string;

  @Column({ type: 'text', nullable: true, comment: 'Game description' })
  description: string;

  @Column({ length: 255, nullable: true, comment: 'Game icon URL' })
  icon: string;

  @Column({ type: 'tinyint', default: 1, comment: 'Status: 0=disabled, 1=enabled' })
  status: number;

  @Column({ type: 'int', default: 0, comment: 'Sort order' })
  sort_order: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToMany(() => Table, table => table.gameType)
  tables: Table[];

  @OneToMany(() => BetOption, betOption => betOption.gameType)
  betOptions: BetOption[];

  @OneToMany(() => GameRound, gameRound => gameRound.gameType)
  gameRounds: GameRound[];
}
