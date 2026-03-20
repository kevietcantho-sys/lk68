import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, Repository } from 'typeorm';
import { TermsAgreement } from 'src/models/TermsAgreement';
import { TermsAgreementTranslation } from 'src/models/TermsAgreementTranslation';
import { APIException } from 'src/exceptions';
import { Admin } from 'src/models/Admin';
import { AdminLogService } from './adminLog.service';

@Injectable()
export class TermsService {
  constructor(
    @InjectRepository(TermsAgreement)
    private readonly termsRepository: Repository<TermsAgreement>,
    @InjectRepository(TermsAgreementTranslation)
    private readonly translationRepository: Repository<TermsAgreementTranslation>,
    private readonly adminLogService: AdminLogService,
  ) {}

  private async fillTranslation(terms: TermsAgreement, language: string): Promise<TermsAgreement> {
    const translation = await this.translationRepository.findOne({
      where: { terms_agreement_id: terms.id, language },
    });

    if (translation) {
      terms.title = translation.title;
      terms.content = translation.content;
      return terms;
    }

    const fallback = await this.translationRepository.findOne({
      where: { terms_agreement_id: terms.id, language: 'en-US' },
    });
    terms.title = fallback?.title || '';
    terms.content = fallback?.content || '';
    return terms;
  }

  async getActiveList(language: string = 'en-US', page = 1, limit = 10) {
    const [termsList] = await this.termsRepository.findAndCount({
      where: { status: 1 },
      order: { priority: 'DESC', created_at: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });

    const list = await Promise.all(termsList.map(terms => this.fillTranslation(terms, language)));

    return {
      list,
      total: list.length,
    };
  }

  async getById(id: number, language: string = 'en-US') {
    const terms = await this.termsRepository.findOne({
      where: { id, status: 1 },
    });

    if (!terms) {
      throw new APIException('Terms agreement not found');
    }

    return this.fillTranslation(terms, language);
  }

  async getAdminList(page: number, limit: number, status?: number, keyword?: string) {
    const qb = this.termsRepository
      .createQueryBuilder('terms')
      .leftJoinAndSelect('terms.translations', 'translation')
      .distinct(true)
      .orderBy('terms.priority', 'DESC')
      .addOrderBy('terms.created_at', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    if (status !== undefined && status !== null) {
      qb.andWhere('terms.status = :status', { status });
    }

    if (keyword) {
      qb.andWhere(
        new Brackets(qb1 =>
          qb1.where('terms.version LIKE :keyword').orWhere('translation.title LIKE :keyword'),
        ),
        { keyword: `%${keyword}%` },
      );
    }

    const [data, total] = await qb.getManyAndCount();

    data.forEach(item => {
      const enTranslation = item.translations?.find(t => t.language === 'en-US');
      if (enTranslation) {
        item.title = enTranslation.title;
      }
    });

    return { data, total };
  }

  async getAdminById(id: number) {
    const terms = await this.termsRepository.findOne({
      where: { id },
      relations: ['translations'],
    });

    if (!terms) {
      throw new APIException('Terms agreement not found');
    }

    return terms;
  }

  async save(
    data: {
      id?: number;
      status: number;
      priority: number;
      version?: string;
      translations: Array<{ language: string; title: string; content: string }>;
    },
    admin: Admin,
    requestInfo: any,
    clientIp: string,
  ) {
    if (!data.translations?.length) {
      throw new APIException('Translations are required');
    }

    const hasEnglish = data.translations.some(t => t.language === 'en-US' && t.title && t.content);
    if (!hasEnglish) {
      throw new APIException('English translation is required');
    }

    if (data.id) {
      return this.update(data.id, data, admin, requestInfo, clientIp);
    }

    return this.create(data, admin, requestInfo, clientIp);
  }

  private async create(
    data: {
      status: number;
      priority: number;
      version?: string;
      translations: Array<{ language: string; title: string; content: string }>;
    },
    admin: Admin,
    requestInfo: any,
    clientIp: string,
  ) {
    const terms = this.termsRepository.create({
      status: data.status,
      priority: data.priority,
      version: data.version,
    });
    await this.termsRepository.save(terms);

    const translations = data.translations.map(translation =>
      this.translationRepository.create({
        terms_agreement_id: terms.id,
        language: translation.language,
        title: translation.title,
        content: translation.content,
      }),
    );
    await this.translationRepository.save(translations);
    await this.adminLogService.saveLog(admin, 'terms_create', requestInfo, clientIp);

    return this.getAdminById(terms.id);
  }

  private async update(
    id: number,
    data: {
      status: number;
      priority: number;
      version?: string;
      translations: Array<{ language: string; title: string; content: string }>;
    },
    admin: Admin,
    requestInfo: any,
    clientIp: string,
  ) {
    const existing = await this.termsRepository.findOne({ where: { id } });
    if (!existing) {
      throw new APIException('Terms agreement not found');
    }

    await this.termsRepository.update(id, {
      status: data.status,
      priority: data.priority,
      version: data.version,
    });

    await this.translationRepository.delete({ terms_agreement_id: id });
    const translations = data.translations.map(translation =>
      this.translationRepository.create({
        terms_agreement_id: id,
        language: translation.language,
        title: translation.title,
        content: translation.content,
      }),
    );
    await this.translationRepository.save(translations);

    await this.adminLogService.saveLog(admin, 'terms_update', requestInfo, clientIp);
    return this.getAdminById(id);
  }

  async delete(id: number, admin: Admin, requestInfo: any, clientIp: string) {
    const existing = await this.termsRepository.findOne({ where: { id } });
    if (!existing) {
      throw new APIException('Terms agreement not found');
    }

    await this.translationRepository.delete({ terms_agreement_id: id });
    await this.termsRepository.delete(id);
    await this.adminLogService.saveLog(admin, 'terms_delete', requestInfo, clientIp);
    return { success: true };
  }
}
