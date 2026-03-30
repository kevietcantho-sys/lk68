import { Exclude } from 'class-transformer';
import { Entity, Column, PrimaryGeneratedColumn, OneToMany, UpdateDateColumn, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { AdminPermission } from './AdminPermission';
import { AdminRole } from './AdminRole';
import { Table } from './Table';

@Entity({ name: 'admins' })
export class Admin {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  username: string;

  @Exclude()
  @Column()
  password: string;

  @Column()
  referral: string;

  @Column({ type: 'int', unsigned: true, nullable: true })
  table_id: number | null;

  @Column({ type: 'tinyint', width: 1, default: 0 })
  allow_change_odds_trigger: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToMany(type => AdminPermission, admin_permission => admin_permission.admin)
  admin_permission: AdminPermission[];

  @OneToMany(type => AdminRole, admin_role => admin_role.admin)
  admin_role: AdminRole[];

  @ManyToOne(() => Table, { nullable: true })
  @JoinColumn({ name: 'table_id' })
  table?: Table | null;
}
