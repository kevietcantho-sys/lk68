import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, JoinColumn, OneToOne } from 'typeorm';
import { GameRound } from './GameRound';

export enum CockfightWinner {
  MERON = 'meron',
  WALA = 'wala',
  BDD = 'bdd'
}

@Entity({ name: 'cockfight_results' })
export class CockfightResult {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', unsigned: true, unique: true, comment: 'Game round ID' })
  round_id: number;

  @Column({ type: 'enum', enum: CockfightWinner, nullable: true, comment: 'Winner (matches bet_value)' })
  winner: CockfightWinner;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToOne(() => GameRound, round => round.cockfightResult)
  @JoinColumn({ name: 'round_id' })
  round: GameRound;
}
