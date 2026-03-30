import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, Unique, Index } from 'typeorm';

@Entity({ name: 'online_user_stats' })
@Unique(['stat_hour'])
export class OnlineUserStat {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'datetime', comment: '统计小时（整点）' })
  @Index()
  stat_hour: Date;

  @Column({ type: 'int', default: 0, comment: '该小时内的最大在线用户数' })
  max_online_users: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
