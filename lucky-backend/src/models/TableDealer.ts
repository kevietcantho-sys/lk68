import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, JoinColumn, ManyToOne, Index } from 'typeorm';
import { Table } from './Table';
import { GameDealer } from './GameDealer';

@Entity({ name: 'table_dealers' })
@Index('idx_is_active', ['is_active'])
export class TableDealer {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', unsigned: true, comment: 'Table ID' })
  table_id: number;

  @Column({ type: 'int', unsigned: true, comment: 'Dealer ID' })
  dealer_id: number;

  @Column({ type: 'tinyint', default: 1, comment: 'Is currently active: 0=inactive, 1=active' })
  is_active: number;

  @Column({ type: 'time', nullable: true, comment: 'Shift start time' })
  shift_start: string;

  @Column({ type: 'time', nullable: true, comment: 'Shift end time' })
  shift_end: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Table, table => table.tableDealers)
  @JoinColumn({ name: 'table_id' })
  table: Table;

  @ManyToOne(() => GameDealer, dealer => dealer.tableDealers)
  @JoinColumn({ name: 'dealer_id' })
  dealer: GameDealer;
}
