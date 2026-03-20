import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn, Index } from 'typeorm';
import { Announcement } from './Announcement';

@Entity({ name: 'announcement_translations' })
@Index(['announcement_id', 'language'], { unique: true })
export class AnnouncementTranslation {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ comment: 'Foreign key to announcements table' })
  announcement_id: number;

  @Column({ length: 10, comment: 'Language code: en-US, zh-TW, vi-VN' })
  language: string;

  @Column({ length: 255, comment: 'Announcement title' })
  title: string;

  @Column({ type: 'text', comment: 'Announcement content in rich text format (HTML)' })
  content: string;

  @ManyToOne(() => Announcement, announcement => announcement.translations)
  @JoinColumn({ name: 'announcement_id' })
  announcement: Announcement;
}
