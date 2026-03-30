import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { TableDealer } from './TableDealer';

@Entity({ name: 'game_dealers' })
export class GameDealer {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100, comment: 'Dealer name' })
  name: string;

  @Column({ length: 255, nullable: true, comment: 'Dealer avatar image URL' })
  avatar: string;

  @Column({ type: 'text', nullable: true, comment: 'Dealer description' })
  description: string;

  @Column({ type: 'tinyint', default: 1, comment: 'Status: 0=disabled, 1=active' })
  status: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToMany(() => TableDealer, tableDealer => tableDealer.dealer)
  tableDealers: TableDealer[];
}