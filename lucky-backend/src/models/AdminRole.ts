import { Entity, Column, PrimaryGeneratedColumn, ManyToOne } from 'typeorm';
import { Admin } from './Admin';
import { Role } from './Role';

@Entity({ name: 'admin_roles' })
export class AdminRole {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  admin_id: number;

  @Column()
  role_id: number;

  @ManyToOne(type => Admin, admin => admin.admin_role)
  admin: Admin;

  @ManyToOne(type => Role, role => role.admin_role)
  role: Role;
}
