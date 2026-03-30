import { Exclude } from 'class-transformer';
import { Entity, Column, PrimaryGeneratedColumn, OneToMany, UpdateDateColumn, CreateDateColumn } from 'typeorm';
import { AdminPermission } from './AdminPermission';
import { AdminRole } from './AdminRole';

@Entity({ name: 'admin_log' })
export class AdminLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  admin_id: string;

  @Column()
  admin_username: string;

  @Column()
  request_url: string;

  @Column()
  request_method: string;

  @Column()
  request_data: string;

  @Column()
  ip: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

}
