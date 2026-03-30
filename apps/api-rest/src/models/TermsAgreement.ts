import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import { Expose } from 'class-transformer';
import { TermsAgreementTranslation } from './TermsAgreementTranslation';

@Entity({ name: 'terms_agreements' })
export class TermsAgreement {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50, nullable: true, comment: 'Version identifier' })
  version: string;

  @Expose()
  title?: string;

  @Expose()
  content?: string;

  @Column({ type: 'tinyint', default: 1, comment: 'Status 1=enabled 0=disabled' })
  status: number;

  @Column({ type: 'int', default: 0, comment: 'Display priority, higher value first' })
  priority: number;

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;

  @OneToMany(() => TermsAgreementTranslation, translation => translation.terms, { cascade: ['remove'] })
  translations: TermsAgreementTranslation[];
}
