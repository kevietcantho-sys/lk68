import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn, Index } from 'typeorm';
import { User } from './User';
import { Admin } from './Admin';
import { UserWalletLog } from './UserWalletLog';
import { AdminWalletAdjustmentType } from 'src/constants/AdminWalletAdjustmentType';

@Entity({ name: 'admin_wallet_adjustments' })
@Index('idx_user_id', ['user_id'])
@Index('idx_admin_id', ['admin_id'])
@Index('idx_aw_type', ['type'])
export class AdminWalletAdjustment {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id: number;

  @Column({ type: 'int', unsigned: true, comment: 'User ID' })
  user_id: number;

  @Column({ type: 'int', unsigned: true, comment: 'Admin ID' })
  admin_id: number;

  @Column({ type: 'enum', enum: AdminWalletAdjustmentType, comment: 'Adjustment type' })
  type: AdminWalletAdjustmentType;

  @Column({ type: 'decimal', precision: 15, scale: 3, comment: 'Amount adjusted' })
  amount: number;

  @Column({ type: 'decimal', precision: 15, scale: 3, comment: 'Balance before adjustment' })
  before_balance: number;

  @Column({ type: 'decimal', precision: 15, scale: 3, comment: 'Balance after adjustment' })
  after_balance: number;

  @Column({ type: 'int', unsigned: true, nullable: true, comment: 'Related wallet log ID' })
  wallet_log_id: number;

  @Column({ type: 'varchar', length: 255, nullable: true, comment: 'Remark' })
  remark: string;

  @CreateDateColumn({ type: 'timestamp', comment: 'Created time' })
  created_at: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
  user: User;

  @ManyToOne(() => Admin)
  @JoinColumn({ name: 'admin_id', referencedColumnName: 'id' })
  admin: Admin;

  @ManyToOne(() => UserWalletLog)
  @JoinColumn({ name: 'wallet_log_id', referencedColumnName: 'id' })
  wallet_log: UserWalletLog;
}

