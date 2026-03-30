import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, JoinColumn, OneToOne, OneToMany } from 'typeorm';
import Decimal from 'decimal.js';
import { User } from './User';
import { UserWalletLog } from './UserWalletLog';

@Entity({ name: 'user_wallet' })
export class UserWallet {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', unsigned: true, unique: true, comment: 'User ID' })
  user_id: number;

  @Column({
    type: 'decimal',
    precision: 15,
    scale: 3,
    default: 0.00,
    comment: 'Current balance',
    transformer: {
      to: (value: number | string | Decimal) => {
        if (value instanceof Decimal) {
          return value.toFixed(3);
        }
        return new Decimal(value || 0).toFixed(3);
      },
      from: (value: string) => new Decimal(value || 0).toNumber()
    }
  })
  balance: number;

  @Column({
    type: 'decimal',
    precision: 15,
    scale: 3,
    default: 0.00,
    comment: 'Frozen balance (pending bets)',
    transformer: {
      to: (value: number | string | Decimal) => {
        if (value instanceof Decimal) {
          return value.toFixed(3);
        }
        return new Decimal(value || 0).toFixed(3);
      },
      from: (value: string) => new Decimal(value || 0).toNumber()
    }
  })
  frozen_balance: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @OneToMany(() => UserWalletLog, log => log.user)
  walletLogs: UserWalletLog[];
}
