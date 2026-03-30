import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, JoinColumn, ManyToOne, Index } from 'typeorm';
import { User } from './User';
import { WalletLogType } from 'src/constants/WalletLogType';

@Entity({ name: 'user_wallet_logs' })
@Index('idx_type', ['type'])
@Index('idx_created_at', ['created_at'])
@Index('idx_related', ['related_type', 'related_id'])
export class UserWalletLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', unsigned: true, comment: 'User ID' })
  user_id: number;

  @Column({ type: 'enum', enum: WalletLogType, comment: 'Transaction type' })
  type: WalletLogType;

  @Column({ type: 'decimal', precision: 12, scale: 3, comment: 'Amount' })
  amount: number;

  @Column({ type: 'decimal', precision: 15, scale: 3, comment: 'Balance before' })
  before: number;

  @Column({ type: 'decimal', precision: 15, scale: 3, comment: 'Balance after' })
  after: number;

  @Column({ type: 'int', unsigned: true, nullable: true, comment: 'Related ID (e.g., bet ID)' })
  related_id: number;

  @Column({ length: 50, nullable: true, comment: 'Related type' })
  related_type: string;

  @Column({ length: 255, nullable: true, comment: 'Description' })
  description: string;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;
}
