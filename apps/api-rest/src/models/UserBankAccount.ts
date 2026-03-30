import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from './User';
import { PaymentGateway } from './PaymentGateway';

@Entity({ name: 'user_bank_account' })
export class UserBankAccount {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id: number;

  @Column({ type: 'int', unsigned: true, comment: '用户ID' })
  user_id: number;

  @Column({ type: 'int', unsigned: true, nullable: true, comment: '支付网关ID' })
  payment_gateway_id: number;

  @Column({ type: 'varchar', length: 100, comment: '银行名称' })
  bank_name: string;

  @Column({ type: 'varchar', length: 50, nullable: true, comment: '银行代码' })
  bank_code: string;

  @Column({ type: 'varchar', length: 100, comment: '开户人姓名' })
  account_name: string;

  @Column({ type: 'varchar', length: 64, comment: '银行账号' })
  account_number: string;

  @Column({ type: 'varchar', length: 50, nullable: true, comment: 'IFSC/SWIFT代码' })
  ifsc_code: string;

  @Column({ type: 'varchar', length: 100, nullable: true, comment: '开户行网点' })
  branch_name: string;

  @Column({ type: 'tinyint', default: 0, comment: '是否默认账户：0=否,1=是' })
  is_default: number;

  @Column({ type: 'tinyint', default: 1, comment: '状态：0=禁用,1=启用' })
  status: number;

  @Column({ type: 'tinyint', default: 0, comment: '是否删除：0=否,1=是' })
  is_deleted: number;

  @CreateDateColumn({ type: 'timestamp', comment: '创建时间' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp', comment: '更新时间' })
  updated_at: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
  user: User;

  @ManyToOne(() => PaymentGateway)
  @JoinColumn({ name: 'payment_gateway_id', referencedColumnName: 'id' })
  payment_gateway: PaymentGateway;
}
