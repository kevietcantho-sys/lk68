import { Entity, Column, PrimaryGeneratedColumn, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { AdminRole } from './AdminRole';
import { RolePermission } from './RolePermission';

@Entity({ name: 'roles' })
export class Role {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToMany(type => RolePermission, role_permission => role_permission.role)
  role_permission: RolePermission[];

  @OneToMany(type => AdminRole, admin_role => admin_role.role)
  admin_role: AdminRole[];
}
