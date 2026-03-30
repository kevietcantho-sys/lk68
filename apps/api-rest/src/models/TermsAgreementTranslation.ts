import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { TermsAgreement } from './TermsAgreement';

@Entity({ name: 'terms_agreement_translations' })
export class TermsAgreementTranslation {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'int', comment: 'Terms agreement ID' })
  terms_agreement_id: number;

  @Column({ length: 10, comment: 'Language code, e.g. en-US' })
  language: string;

  @Column({ length: 255, comment: 'Terms title' })
  title: string;

  @Column({ type: 'text', comment: 'Terms content (HTML)' })
  content: string;

  @ManyToOne(() => TermsAgreement, terms => terms.translations, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'terms_agreement_id' })
  terms: TermsAgreement;
}
