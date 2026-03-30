import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, JoinColumn, ManyToOne, Index } from 'typeorm';
import { User } from './User';

export enum TransactionType {
  DEPOSIT = 'deposit',
  WITHDRAW = 'withdraw'
}

export enum TransactionStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled'
}

@Entity({ name: 'transactions' })
@Index('idx_status', ['status'])
@Index('idx_type', ['type'])
export class Transaction {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', unsigned: true, comment: 'User ID' })
  user_id: number;

  @Column({ type: 'enum', enum: TransactionType, comment: 'Transaction type' })
  type: TransactionType;

  @Column({ type: 'decimal', precision: 12, scale: 3, comment: 'Amount' })
  amount: number;

  @Column({ type: 'decimal', precision: 10, scale: 3, default: 0.00, comment: 'Fee' })
  fee: number;

  @Column({ type: 'decimal', precision: 12, scale: 3, comment: 'Actual amount' })
  actual_amount: number;

  @Column({ length: 50, comment: 'Payment method' })
  method: string;

  @Column({ type: 'enum', enum: TransactionStatus, default: TransactionStatus.PENDING, comment: 'Status' })
  status: TransactionStatus;

  @Column({ length: 100, unique: true, comment: 'Order number' })
  order_no: string;

  @Column({ length: 100, nullable: true, comment: 'Third party order number' })
  third_party_no: string;

  @Column({ type: 'text', nullable: true, comment: 'Remark' })
  remark: string;

  @Column({ type: 'timestamp', nullable: true, comment: 'Processed time' })
  processed_at: Date;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;
}
