import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import { Table } from './Table';
import { BetOption } from './BetOption';

@Entity({ name: 'table_bet_options' })
@Index('idx_table_bet_option_table', ['table_id'])
@Index('idx_table_bet_option_option', ['bet_option_id'])
@Index('uk_table_bet_option', ['table_id', 'bet_option_id'], { unique: true })
export class TableBetOption {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', unsigned: true, comment: 'Table ID' })
  table_id: number;

  @Column({ type: 'int', unsigned: true, comment: 'Bet option ID' })
  bet_option_id: number;

  @Column({ type: 'decimal', precision: 8, scale: 2, default: 1.0, comment: 'Table specific odds' })
  odds: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Table, table => table.tableBetOptions, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'table_id' })
  table: Table;

  @ManyToOne(() => BetOption, { eager: true })
  @JoinColumn({ name: 'bet_option_id' })
  betOption: BetOption;
}
