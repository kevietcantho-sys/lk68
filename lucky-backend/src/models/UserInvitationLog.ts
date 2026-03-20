import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, Unique, ManyToOne, JoinColumn } from 'typeorm';
import {User} from "./User";


@Entity({ name: 'user_invitation_log' })
@Unique('idx_user_id', ['user_id', 'be_invite_user_id'])
@Unique('idx_be_invite_user_id', ['be_invite_user_id'])
export class UserInvitationLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', nullable: false })
  user_id: number;

  @Column({ type: 'int', nullable: false })
  be_invite_user_id: number;

  @Column({ type: 'tinyint' })
  be_invite_user_is_bind_social_media: number;

  @CreateDateColumn({ type: 'timestamp', nullable: true })
  created_at: Date;

  @UpdateDateColumn({ type: 'timestamp', nullable: true })
  updated_at: Date;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id', referencedColumnName: 'id' })
  inviter_user: User;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'be_invite_user_id', referencedColumnName: 'id' })
  be_invite_user: User;
}
