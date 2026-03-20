import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, JoinColumn, ManyToOne, Index } from 'typeorm';
import { GameRound } from './GameRound';
import { BetOption } from './BetOption';

@Entity({ name: 'round_bet_options' })
@Index('idx_round_id', ['round_id'])
@Index('idx_round_bet_option', ['round_id', 'bet_option_id'], { unique: true })
export class RoundBetOption {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', unsigned: true, comment: 'Game round ID' })
  round_id: number;

  @Column({ type: 'int', unsigned: true, comment: 'Bet option ID' })
  bet_option_id: number;

  @Column({ type: 'decimal', precision: 8, scale: 2, comment: 'Odds for this round' })
  odds: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => GameRound, round => round.roundBetOptions)
  @JoinColumn({ name: 'round_id' })
  round: GameRound;

  @ManyToOne(() => BetOption)
  @JoinColumn({ name: 'bet_option_id' })
  betOption: BetOption;
}
