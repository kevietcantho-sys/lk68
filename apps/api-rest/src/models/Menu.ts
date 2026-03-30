import { Entity, Column, PrimaryGeneratedColumn, OneToMany, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { AdminPermission } from './AdminPermission';
import { RolePermission } from './RolePermission';

@Entity({ name: 'menus' })
export class Menu {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  route: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToMany(type => AdminPermission, admin_permission => admin_permission.menu)
  admin_permission: AdminPermission[];

  @OneToMany(type => RolePermission, role_permission => role_permission.menu)
  role_permission: RolePermission[];
}
