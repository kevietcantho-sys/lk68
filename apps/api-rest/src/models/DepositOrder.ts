import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from './User';
import { PaymentGateway } from './PaymentGateway';
import { DepositOrderStatus } from '../constants/DepositOrderStatus';

@Entity({ name: 'deposit_order' })
export class DepositOrder {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id: number;

  @Column({ type: 'int', unsigned: true, comment: '用户ID' })
  user_id: number;

  @Column({ type: 'varchar', length: 64, unique: true, comment: '内部订单号' })
  order_no: string;

  @Column({ type: 'varchar', length: 64, nullable: true, comment: '外部订单号（支付网关返回）' })
  out_order_no: string;

  @Column({ type: 'decimal', precision: 18, scale: 3, comment: '充值金额' })
  amount: number;

  @Column({ type: 'decimal', precision: 18, scale: 3, comment: '付款金额' })
  pay_amount: number;

  @Column({ type: 'varchar', length: 10, default: 'USD', comment: '付款币种' })
  pay_currency: string;

  @Column({ type: 'varchar', length: 500, nullable: true, comment: '支付链接' })
  pay_url: string;

  @Column({ type: 'int', unsigned: true, nullable: true, comment: '支付网关ID' })
  payment_gateway_id: number;

  @Column({ type: 'varchar', length: 64, unique: true, comment: '内部订单号' })
  bank_code: string;

  @Column({ type: 'enum', enum: DepositOrderStatus, default: DepositOrderStatus.PENDING, comment: '充值状态' })
  status: DepositOrderStatus;

  @Column({ type: 'timestamp', nullable: true, comment: '支付完成时间' })
  paid_at: Date;

  @Column({ type: 'timestamp', nullable: true, comment: '过期时间' })
  expired_at: Date;

  @Column({ type: 'varchar', length: 255, nullable: true, comment: '备注' })
  remark: string;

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
}
