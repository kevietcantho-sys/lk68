import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from './User';

@Entity({ name: 'user_login_logs' })
export class UserLoginLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  user_id: number;

  @Column()
  account: string;

  @Column()
  ip_address: string;

  @Column({ type: 'text', nullable: true })
  user_agent: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  login_time: Date;

  @Column({ type: 'enum', enum: ['success', 'failed'], default: 'success' })
  status: 'success' | 'failed';

  @Column({ nullable: true })
  failure_reason: string;

  @CreateDateColumn()
  created_at: Date;

  @ManyToOne(type => User)
  @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
  user: User;
}
