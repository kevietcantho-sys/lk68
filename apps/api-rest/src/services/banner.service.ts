import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Banner, BannerLinkType } from 'src/models/Banner';
import { Admin } from 'src/models/Admin';
import { AdminLogService } from './adminLog.service';
import { APIException } from 'src/exceptions';

type BannerPayload = {
  title: string;
  image: string;
  type?: BannerLinkType | '' | null;
  link?: string | null;
  status: number;
};

@Injectable()
export class BannerService {
  constructor(
    @InjectRepository(Banner)
    private readonly bannerRepository: Repository<Banner>,
    private readonly adminLogService: AdminLogService,
  ) {}

  private normalizeType(type?: BannerLinkType | '' | null): BannerLinkType | null {
    if (type === 'external' || type === 'app') {
      return type;
    }
    return null;
  }

  private normalizeLink(link?: string | null): string | null {
    if (!link) {
      return null;
    }
    const trimmed = link.trim();
    return trimmed.length ? trimmed : null;
  }

  async getList(
    page: number,
    limit: number,
    filters: { status?: number; type?: 'external' | 'app'; keyword?: string },
  ) {
    const qb = this.bannerRepository.createQueryBuilder('banner');

    if (typeof filters.status === 'number') {
      qb.andWhere('banner.status = :status', { status: filters.status });
    }

    if (filters.type) {
      qb.andWhere('banner.type = :type', { type: filters.type });
    }

    if (filters.keyword) {
      qb.andWhere('banner.title LIKE :keyword', { keyword: `%${filters.keyword}%` });
    }

    qb.orderBy('banner.id', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    const [data, total] = await qb.getManyAndCount();

    return { data, total };
  }

  async getById(id: number) {
    const record = await this.bannerRepository.findOne({ where: { id } });
    if (!record) {
      throw new APIException('Banner not found');
    }
    return record;
  }

  async getEnabledBanners(limit?: number) {
    return this.bannerRepository.find({
      where: { status: 1 },
      order: { id: 'DESC' },
      take: limit,
    });
  }

  async create(payload: BannerPayload, admin: Admin, requestInfo: any, clientIp: string) {
    const banner = this.bannerRepository.create({
      title: payload.title,
      image: payload.image,
      type: this.normalizeType(payload.type ?? null),
      link: this.normalizeLink(payload.link ?? null),
      status: payload.status ?? 1,
    });
    const saved = await this.bannerRepository.save(banner);
    await this.adminLogService.saveLog(admin, 'banner_create', requestInfo, clientIp);
    return saved;
  }

  async update(id: number, payload: BannerPayload, admin: Admin, requestInfo: any, clientIp: string) {
    const record = await this.getById(id);

    record.title = payload.title;
    record.image = payload.image;
    record.type = this.normalizeType(payload.type ?? null);
    record.link = this.normalizeLink(payload.link ?? null);
    record.status = payload.status;

    const saved = await this.bannerRepository.save(record);
    await this.adminLogService.saveLog(admin, 'banner_update', requestInfo, clientIp);
    return saved;
  }

  async delete(id: number, admin: Admin, requestInfo: any, clientIp: string) {
    const record = await this.getById(id);
    await this.bannerRepository.remove(record);
    await this.adminLogService.saveLog(admin, 'banner_delete', requestInfo, clientIp);
    return true;
  }
}
