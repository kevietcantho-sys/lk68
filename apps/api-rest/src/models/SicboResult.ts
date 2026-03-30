import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, JoinColumn, OneToOne } from 'typeorm';
import { GameRound } from './GameRound';

@Entity({ name: 'sicbo_results' })
export class SicboResult {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', unsigned: true, unique: true, comment: 'Game round ID' })
  round_id: number;

  @Column({ type: 'tinyint', comment: 'Dice 1 value (1-6)' })
  dice1: number;

  @Column({ type: 'tinyint', comment: 'Dice 2 value (1-6)' })
  dice2: number;

  @Column({ type: 'tinyint', comment: 'Dice 3 value (1-6)' })
  dice3: number;

  @Column({ type: 'tinyint', comment: 'Total points' })
  total_points: number;

  @Column({ type: 'tinyint', default: 0, comment: 'Is small: 1=small, 0=big' })
  is_small: number;

  @Column({ type: 'tinyint', default: 0, comment: 'Is odd: 1=odd, 0=even' })
  is_odd: number;

  @Column({ type: 'tinyint', default: 0, comment: 'Is triple: 0=no, 1=yes' })
  is_triple: number;

  @Column({ type: 'tinyint', nullable: true, comment: 'Triple number (1-6) or null' })
  triple_number: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToOne(() => GameRound, round => round.sicboResult)
  @JoinColumn({ name: 'round_id' })
  round: GameRound;
}
