import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from './User';
import { Admin } from './Admin';
import { PasswordChangeTrigger } from './UserPasswordChangeLog';

@Entity({ name: 'user_password_reset_logs' })
export class UserPasswordResetLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', unsigned: true })
  user_id: number;

  @Column({ type: 'enum', enum: PasswordChangeTrigger, default: PasswordChangeTrigger.USER })
  triggered_by: PasswordChangeTrigger;

  @Column({ type: 'int', unsigned: true, nullable: true })
  admin_id: number | null;

  @Column({ type: 'varchar', length: 45, nullable: true })
  ip_address: string | null;

  @Column({ type: 'text', nullable: true })
  user_agent: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true })
  remark: string | null;

  @CreateDateColumn({ type: 'timestamp' })
  created_at: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @ManyToOne(() => Admin)
  @JoinColumn({ name: 'admin_id' })
  admin: Admin | null;
}
