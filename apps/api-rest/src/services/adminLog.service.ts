import { Injectable, Logger } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import moment from "moment";
import { Admin } from "src/models/Admin";
import { AdminLog } from "src/models/AdminLog";
import { Repository } from "typeorm";


@Injectable()
export class AdminLogService {
  private readonly logger = new Logger(AdminLogService.name);

  constructor(
    @InjectRepository(AdminLog)
    private adminLogRepository: Repository<AdminLog>,
  ) { }


  //参数设置新增与修改
  async saveLog(admin: Admin, title: string, requestInfo: any, clinetIp: string) {
    var adminLog = new AdminLog();
    adminLog.title = title;
    adminLog.admin_id = admin.id.toString();
    adminLog.admin_username = admin.username;
    adminLog.request_url = requestInfo.url;
    adminLog.request_method = requestInfo.method;
    adminLog.request_data = JSON.stringify(requestInfo);
    adminLog.ip = clinetIp;
    try {
      await this.adminLogRepository.save(adminLog);
    } catch (error) {
      this.logger.error(error);
    }

  }

  async getList(
    page: number,
    limit: number,
    filters: {
      title?: string;
      admin_username?: string;
      request_method?: string;
      request_url?: string;
      start_date?: string;
      end_date?: string;
    }
  ) {
    const qb = this.adminLogRepository
      .createQueryBuilder('log')
      .orderBy('log.id', 'DESC');

    const title = filters.title?.trim();
    if (title) {
      qb.andWhere('log.title LIKE :title', { title: `%${title}%` });
    }

    const adminUsername = filters.admin_username?.trim();
    if (adminUsername) {
      qb.andWhere('log.admin_username LIKE :adminUsername', { adminUsername: `%${adminUsername}%` });
    }

    const requestMethod = filters.request_method?.trim().toUpperCase();
    if (requestMethod) {
      qb.andWhere('log.request_method = :requestMethod', { requestMethod });
    }

    const requestUrl = filters.request_url?.trim();
    if (requestUrl) {
      qb.andWhere('log.request_url LIKE :requestUrl', { requestUrl: `%${requestUrl}%` });
    }

    if (filters.start_date) {
      const start = moment(filters.start_date).startOf('day');
      if (start.isValid()) {
        qb.andWhere('log.created_at >= :startDate', { startDate: start.toDate() });
      }
    }

    if (filters.end_date) {
      const end = moment(filters.end_date).endOf('day');
      if (end.isValid()) {
        qb.andWhere('log.created_at <= :endDate', { endDate: end.toDate() });
      }
    }

    const [list, total] = await qb
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return { list, total };
  }
}
