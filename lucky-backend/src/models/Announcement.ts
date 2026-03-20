import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Expose } from 'class-transformer';
import { AnnouncementTranslation } from './AnnouncementTranslation';

@Entity({ name: 'announcements' })
export class Announcement {
  @PrimaryGeneratedColumn()
  id: number;

  @Expose()
  title: string;

  @Expose()
  content: string;

  @Column({ type: 'tinyint', default: 1, comment: 'Status: 0=disabled, 1=enabled' })
  status: number;

  @Column({ type: 'int', default: 0, comment: 'Display priority, higher value shows first' })
  priority: number;

  @Column({ type: 'tinyint', default: 0, comment: 'Announcement type: 0=general, 1=urgent, 2=maintenance, 3=promotion' })
  type: number;

  @Column({ type: 'datetime', nullable: true, comment: 'Publish start time' })
  publish_time: Date;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToMany(() => AnnouncementTranslation, translation => translation.announcement)
  translations: AnnouncementTranslation[];
}
