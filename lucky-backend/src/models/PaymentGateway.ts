import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { DepositOrder } from './DepositOrder';
import { Exclude } from 'class-transformer';

@Entity({ name: 'payment_gateway' })
export class PaymentGateway {
  @PrimaryGeneratedColumn({ type: 'int', unsigned: true })
  id: number;

  @Column({ type: 'varchar', length: 100, comment: 'Type' })
  type: string;

  @Column({ type: 'varchar', length: 100, comment: '支付网关名称' })
  name: string;

  @Exclude()
  @Column({ type: 'varchar', length: 100, comment: '商户号/商户代码' })
  merchant_code: string;

  @Exclude()
  @Column({ type: 'varchar', length: 255, nullable: true, comment: 'API Host' })
  api_host: string;

  @Exclude()
  @Column({ type: 'varchar', length: 255, comment: 'API Key' })
  api_key: string;

  @Exclude()
  @Column({ type: 'varchar', length: 255, comment: 'API Secret' })
  api_secret: string;

  @Column({ type: 'varchar', length: 50, nullable: true, comment: 'Payment Code (deposit code)' })
  payment_code: string;

  @Column({ type: 'varchar', length: 50, nullable: true, comment: 'Payout Code (withdraw code)' })
  payout_code: string;

  @Column({ type: 'varchar', length: 50, nullable: true, comment: 'Channel Code (payment/payout code)' })
  channel_code: string;

  @Column({ type: 'decimal', precision: 18, scale: 3, default: 0, comment: '单笔最小充值金额' })
  min_deposit: number;

  @Column({ type: 'decimal', precision: 18, scale: 3, default: 0, comment: '单笔最大充值金额' })
  max_deposit: number;

  @Column({ type: 'decimal', precision: 18, scale: 3, default: 0, comment: '单笔最小提现金额' })
  min_withdraw: number;

  @Column({ type: 'decimal', precision: 18, scale: 3, default: 0, comment: '单笔最大提现金额' })
  max_withdraw: number;

  @Column({ type: 'decimal', precision: 18, scale: 3, default: 0, comment: '交易手续费' })
  transaction_fee: number;

  @Column({ type: 'json', nullable: true, default: null, comment: '提现银行' })
  deposit_banks: any;

  @Column({ type: 'json', nullable: true, default: null, comment: '提现银行' })
  withdraw_banks: any;

  @Column({ type: 'tinyint', default: 1, comment: '状态：0=禁用,1=启用' })
  status: number;

  @CreateDateColumn({ type: 'timestamp', nullable: true, comment: '创建时间' })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp', nullable: true, comment: '更新时间' })
  updated_at: Date;

  @OneToMany(() => DepositOrder, depositOrder => depositOrder.payment_gateway)
  deposit_orders: DepositOrder[];
}
