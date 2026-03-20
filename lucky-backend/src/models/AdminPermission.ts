import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Admin } from './Admin';
import { Menu } from './Menu';

@Entity({ name: 'admin_permissions' })
export class AdminPermission {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  admin_id: number;

  @Column()
  menu_id: number;

  @ManyToOne(type => Admin, admin => admin.admin_permission)
  admin: Admin;

  @ManyToOne(type => Menu, menu => menu.admin_permission)
  menu: Menu;
}
