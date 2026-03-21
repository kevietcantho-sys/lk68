import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { GameRound } from './GameRound';

@Entity({ name: 'round_result_adjustments' })
export class RoundResultAdjustment {
  @PrimaryGeneratedColumn({ unsigned: true })
  id: number;

  @Column({ unsigned: true })
  round_id: number;

  @Column({ length: 50 })
  game_type_code: string;

  @Column({ type: 'longtext', nullable: true })
  old_result: string;

  @Column({ type: 'longtext', nullable: true })
  new_result: string;

  @Column({ type: 'enum', enum: ['pending', 'completed'], default: 'pending' })
  status: string;

  @Column({ type: 'timestamp', nullable: true })
  processed_at: Date;

  @Column({ unsigned: true, nullable: true })
  admin_id: number;

  @Column({ length: 50, nullable: true })
  admin_username: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => GameRound)
  @JoinColumn({ name: 'round_id' })
  round: GameRound;
}
