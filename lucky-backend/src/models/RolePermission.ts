import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Menu } from './Menu';
import { Role } from './Role';

@Entity({ name: 'role_permissions' })
export class RolePermission {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  role_id: number;

  @Column()
  menu_id: number;

  @ManyToOne(type => Role, role => role.role_permission)
  role: Role;

  @ManyToOne(type => Menu, menu => menu.role_permission)
  menu: Menu;
}
