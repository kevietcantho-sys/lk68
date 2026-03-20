import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, JoinColumn, ManyToOne, Index } from 'typeorm';
import { Table } from './Table';

@Entity({ name: 'live_rooms' })
@Index('idx_table_status', ['table_id', 'status'])
export class LiveRoom {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ comment: 'Table ID' })
  table_id: number;

  @Column({ length: 100, comment: 'Live room name/route' })
  name: string;

  @Column({ length: 500, comment: 'Push stream URL' })
  push_url: string;

  @Column({ length: 500, comment: 'Pull stream URL' })
  pull_url: string;

  @Column({ length: 50, comment: 'Streaming provider type (aliyun, tencent, aws, etc.)' })
  type: string;

  @Column({ type: 'tinyint', default: 1, comment: 'Status: 0=disabled, 1=enabled' })
  status: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @ManyToOne(() => Table, table => table.liveRooms)
  @JoinColumn({ name: 'table_id' })
  table: Table;

  tc_live_license_url: string;
}
