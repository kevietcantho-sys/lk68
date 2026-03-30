import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Announcement } from 'src/models/Announcement';
import { AnnouncementTranslation } from 'src/models/AnnouncementTranslation';
import { APIException } from 'src/exceptions';
import { Admin } from 'src/models/Admin';
import { AdminLogService } from './adminLog.service';

@Injectable()
export class AnnouncementService {
  constructor(
    @InjectRepository(Announcement)
    private announcementRepository: Repository<Announcement>,
    @InjectRepository(AnnouncementTranslation)
    private translationRepository: Repository<AnnouncementTranslation>,
    private adminLogService: AdminLogService,
  ) {}

  /**
   * Fill announcement with translated title and content
   */
  private async fillTranslation(announcement: Announcement, language: string): Promise<Announcement> {
    const translation = await this.translationRepository.findOne({
      where: { announcement_id: announcement.id, language },
    });

    if (translation) {
      announcement.title = translation.title;
      announcement.content = translation.content;
    } else {
      // Fallback to default language if translation not found
      const defaultTranslation = await this.translationRepository.findOne({
        where: { announcement_id: announcement.id, language: 'en-US' },
      });
      announcement.title = defaultTranslation?.title || '';
      announcement.content = defaultTranslation?.content || '';
    }

    return announcement;
  }

  /**
   * Get active announcements list for users
   */
  async getActiveList(language: string = 'en-US', page: number = 1, limit: number = 10) {
    const now = new Date();
    const where: any = {
      status: 1,
    };

    const [announcements] = await this.announcementRepository.findAndCount({
      where,
      order: { priority: 'DESC', created_at: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });

    // Filter by publish_time
    const filteredAnnouncements = announcements.filter(announcement => {
      const isPublished = !announcement.publish_time || announcement.publish_time <= now;
      return isPublished;
    });

    // Fill translations
    const result = await Promise.all(
      filteredAnnouncements.map(announcement => this.fillTranslation(announcement, language))
    );

    return {
      list: result,
      total: result.length,
    };
  }

  /**
   * Get announcement by id for users
   */
  async getById(id: number, language: string = 'en-US') {
    const announcement = await this.announcementRepository.findOne({
      where: { id, status: 1 },
    });

    if (!announcement) {
      throw new APIException('Announcement not found');
    }

    return await this.fillTranslation(announcement, language);
  }

  /**
   * Admin: Get all announcements list
   */
  async getAdminList(page: number, limit: number, status?: number, type?: number) {
    const where: any = {};
    if (status !== undefined && status !== null) {
      where.status = status;
    }
    if (type !== undefined && type !== null) {
      where.type = type;
    }

    const [announcements, total] = await this.announcementRepository.findAndCount({
      where,
      relations: ['translations'],
      order: { priority: 'DESC', created_at: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });

    // Fill title with English version for display
    announcements.forEach(announcement => {
      const enTranslation = announcement.translations.find(t => t.language === 'en-US');
      if (enTranslation) {
        announcement.title = enTranslation.title;
      }
    });

    return {
      data: announcements,
      total,
    };
  }

  /**
   * Admin: Get announcement by id with all translations
   */
  async getAdminById(id: number) {
    const announcement = await this.announcementRepository.findOne({
      where: { id },
      relations: ['translations'],
    });

    if (!announcement) {
      throw new APIException('Announcement not found');
    }

    return announcement;
  }

  /**
   * Admin: Save announcement (create or update)
   */
  async save(
    data: {
      id?: number;
      status: number;
      priority: number;
      type: number;
      publish_time?: Date;
      translations: Array<{ language: string; title: string; content: string }>;
    },
    admin: Admin,
    requestInfo: any,
    clientIp: string,
  ) {
    if (data.id) {
      // Update existing announcement
      return await this.update(data.id, data, admin, requestInfo, clientIp);
    } else {
      // Create new announcement
      return await this.create(data, admin, requestInfo, clientIp);
    }
  }

  /**
   * Admin: Create announcement
   */
  async create(
    data: {
      status: number;
      priority: number;
      type: number;
      publish_time?: Date;
      translations: Array<{ language: string; title: string; content: string }>;
    },
    admin: Admin,
    requestInfo: any,
    clientIp: string,
  ) {
    // Create announcement
    const announcement = this.announcementRepository.create({
      status: data.status,
      priority: data.priority,
      type: data.type,
      publish_time: data.publish_time,
    });
    await this.announcementRepository.save(announcement);

    // Create translations
    if (data.translations && data.translations.length > 0) {
      const translations = data.translations.map(t =>
        this.translationRepository.create({
          announcement_id: announcement.id,
          language: t.language,
          title: t.title,
          content: t.content,
        }),
      );
      await this.translationRepository.save(translations);
    }

    await this.adminLogService.saveLog(admin, 'announcement_create', requestInfo, clientIp);

    return announcement;
  }

  /**
   * Admin: Update announcement
   */
  async update(
    id: number,
    data: {
      status?: number;
      priority?: number;
      type?: number;
      publish_time?: Date;
      translations?: Array<{ language: string; title: string; content: string }>;
    },
    admin: Admin,
    requestInfo: any,
    clientIp: string,
  ) {
    const announcement = await this.announcementRepository.findOne({ where: { id } });
    if (!announcement) {
      throw new APIException('Announcement not found');
    }

    // Update announcement
    if (data.status !== undefined) announcement.status = data.status;
    if (data.priority !== undefined) announcement.priority = data.priority;
    if (data.type !== undefined) announcement.type = data.type;
    if (data.publish_time !== undefined) announcement.publish_time = data.publish_time;

    await this.announcementRepository.save(announcement);

    // Update translations
    if (data.translations && data.translations.length > 0) {
      // Delete existing translations
      await this.translationRepository.delete({ announcement_id: id });

      // Create new translations
      const translations = data.translations.map(t =>
        this.translationRepository.create({
          announcement_id: id,
          language: t.language,
          title: t.title,
          content: t.content,
        }),
      );
      await this.translationRepository.save(translations);
    }

    await this.adminLogService.saveLog(admin, 'announcement_update', requestInfo, clientIp);

    return announcement;
  }

  /**
   * Admin: Delete announcement
   */
  async delete(id: number, admin: Admin, requestInfo: any, clientIp: string) {
    const announcement = await this.announcementRepository.findOne({ where: { id } });
    if (!announcement) {
      throw new APIException('Announcement not found');
    }

    // Delete translations first
    await this.translationRepository.delete({ announcement_id: id });

    // Delete announcement
    await this.announcementRepository.delete(id);

    await this.adminLogService.saveLog(admin, 'announcement_delete', requestInfo, clientIp);

    return true;
  }
}
