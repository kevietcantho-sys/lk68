import {Exclude, Expose} from 'class-transformer';
import {JoinColumn} from 'typeorm';
import {OneToOne} from 'typeorm';
import {Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn, OneToMany} from 'typeorm';

@Entity({name: 'users'})
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nickname: string;

  @Column()
  username: string;

  @Column()
  email: string;

  @Column()
  phone: string;

  @Column({ nullable: true, default: '+84' })
  country_code: string;

  @Column()
  realname: string;

  @Exclude()
  @Column()
  password: string;

  @Exclude()
  @Column({ nullable: true })
  transaction_password: string;

  @Column()
  avatar: string;

  @Column()
  gender: number;

  @Column()
  is_active: number;

  @Column()
  last_login_at: Date;

  @Column()
  parent_id: number;

  @Column()
  invitation_code: string;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @Column()
  ip: string;

  @Column()
  country: string;

  @Column()
  city: string;

  @OneToOne(type => User, users => users.childs)
  @JoinColumn({name: "parent_id", referencedColumnName: "id"})
  parent: User;

  @OneToMany(type => User, users => users.parent)
  @JoinColumn({name: "id", referencedColumnName: "parent_id"})
  childs: User;

  @Column()
  is_del: number;
}
