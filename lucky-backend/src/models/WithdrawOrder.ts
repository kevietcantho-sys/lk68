import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from './User';
import { PaymentGateway } from './PaymentGateway';
import { UserBankAccount } from './UserBankAccount';
import { WithdrawOrderStatus } from '../constants/WithdrawOrderStatus';

@Entity({ name: 'withdraw_order' })
export class WithdrawOrder {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id: number;

  @Column({ type: 'int', unsigned: true, comment: '用户ID' })
  user_id: number;

  @Column({ type: 'varchar', length: 64, unique: true, comment: '内部订单号' })
  order_no: string;

  @Column({ type: 'varchar', length: 64, nullable: true, comment: '外部订单号（支付网关返回）' })
  out_order_no: string;

  @Column({ type: 'decimal', precision: 18, scale: 8, comment: '提现金额' })
  amount: number;

  @Column({ type: 'decimal', precision: 18, scale: 8, comment: '付款金额' })
  pay_amount: number;

  @Column({ type: 'varchar', length: 10, default: 'USD', comment: '付款币种' })
  pay_currency: string;

  @Column({ type: 'int', unsigned: true, nullable: true, comment: '支付网关ID' })
  payment_gateway_id: number;

  @Column({ type: 'int', unsigned: true, nullable: true, comment: '用户银行卡账户ID' })
  bank_account_id: number;

  @Column({ type: 'enum', enum: WithdrawOrderStatus, default: WithdrawOrderStatus.PENDING, comment: '提现状态' })
  status: WithdrawOrderStatus;

  @Column({ type: 'timestamp', comment: '提现申请时间' })
  requested_at: Date;

  @Column({ type: 'timestamp', nullable: true, comment: '处理完成时间' })
  processed_at: Date;

  @Column({ type: 'varchar', length: 500, nullable: true, comment: '错误信息' })
  error_msg: string;

  @Column({ type: 'varchar', length: 255, nullable: true, comment: '备注（失败原因等）' })
  remark: string;

  @Column({ type: 'tinyint', default: 0, comment: '是否删除：0=否,1=是' })
  is_deleted: number;

  @CreateDateColumn({ type: 'timestamp', comment: '创建时间' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp', comment: '更新时间' })
  updated_at: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
  user: User;

  @ManyToOne(() => PaymentGateway, paymentGateway => paymentGateway.deposit_orders)
  @JoinColumn({ name: 'payment_gateway_id', referencedColumnName: 'id' })
  payment_gateway: PaymentGateway;

  @ManyToOne(() => UserBankAccount)
  @JoinColumn({ name: 'bank_account_id', referencedColumnName: 'id' })
  bank_account: UserBankAccount;
}
