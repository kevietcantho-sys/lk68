import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, JoinColumn, OneToOne, OneToMany } from 'typeorm';
import { User } from './User';
import { TableHost } from './TableHost';

@Entity({ name: 'game_hosts' })
export class GameHost {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', unsigned: true, comment: 'User ID' })
  user_id: number;

  @Column({ type: 'tinyint', default: 1, comment: 'Status: 0=disabled, 1=active' })
  status: number;

  @Column({ type: 'tinyint', default: 0, comment: 'Online status: 0=offline, 1=online' })
  is_online: number;

  @Column({ type: 'timestamp', nullable: true })
  last_login_at: Date;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @OneToMany(() => TableHost, tableHost => tableHost.host)
  tableHosts: TableHost[];
}
