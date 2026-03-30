import { BannerLinkType } from '../enums';

// ─── Announcement ────────────────────────────────────────────────────────────

export interface Announcement {
  id: number;
  title?: string;
  content?: string;
  status: number;
  priority: number;
  /** 0=general, 1=urgent, 2=maintenance, 3=promotion */
  type: number;
  publish_time: string | null;
  created_at: string;
  updated_at: string;
  translations?: AnnouncementTranslation[];
}

// ─── AnnouncementTranslation ─────────────────────────────────────────────────

export interface AnnouncementTranslation {
  id: number;
  announcement_id: number;
  language: string;
  title: string;
  content: string;
}

// ─── Banner ──────────────────────────────────────────────────────────────────

export interface Banner {
  id: number;
  title: string;
  image: string;
  type: BannerLinkType | null;
  link: string | null;
  status: number;
  created_at: string;
  updated_at: string;
}

// ─── CustomerService ─────────────────────────────────────────────────────────

export interface CustomerService {
  id: number;
  type: string;
  name: string;
  link: string;
  remark: string | null;
  created_at: string;
  updated_at: string;
}

// ─── TermsAgreement ──────────────────────────────────────────────────────────

export interface TermsAgreement {
  id: number;
  version: string | null;
  title?: string;
  content?: string;
  status: number;
  priority: number;
  created_at: string;
  updated_at: string;
  translations?: TermsAgreementTranslation[];
}

// ─── TermsAgreementTranslation ──────────────────────────────────────────────

export interface TermsAgreementTranslation {
  id: number;
  terms_agreement_id: number;
  language: string;
  title: string;
  content: string;
}

// ─── KeyValue ────────────────────────────────────────────────────────────────

export interface KeyValue {
  id: number;
  key: string;
  value: string;
  remark: string;
  created_at: string;
  updated_at: string;
}
