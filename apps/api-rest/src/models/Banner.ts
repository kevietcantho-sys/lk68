import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

export type BannerLinkType = 'external' | 'app';

@Entity({ name: 'banners' })
export class Banner {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 255 })
  title: string;

  @Column({ length: 500 })
  image: string;

  @Column({
    type: 'varchar',
    length: 50,
    nullable: true,
    comment: 'external: external url, app: in-app route',
  })
  type: BannerLinkType | null;

  @Column({ length: 500, nullable: true })
  link: string | null;

  @Column({ type: 'tinyint', default: 1, comment: '0=disabled,1=enabled' })
  status: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
