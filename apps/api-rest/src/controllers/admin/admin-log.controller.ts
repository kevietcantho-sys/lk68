import { Controller, Get, Query } from '@nestjs/common';
import Joi from 'joi';
import { AuthAdmin } from 'src/decorators';
import { AdminLogService } from 'src/services/adminLog.service';
import { validate } from 'src/utils/validate';

@Controller('/admin/admin-log')
export class AdminLogController {
  constructor(private readonly adminLogService: AdminLogService) {}

  @Get('list')
  @AuthAdmin()
  async list(@Query() query: any) {
    const params: {
      page: number;
      limit: number;
      title?: string;
      admin_username?: string;
      request_method?: string;
      request_url?: string;
      start_date?: string;
      end_date?: string;
    } = validate(query, {
      page: Joi.number().optional().default(1),
      limit: Joi.number().optional().default(10),
      title: Joi.string().optional().allow('', null),
      admin_username: Joi.string().optional().allow('', null),
      request_method: Joi.string().optional().allow('', null),
      request_url: Joi.string().optional().allow('', null),
      start_date: Joi.string().optional().allow('', null),
      end_date: Joi.string().optional().allow('', null),
    });

    const { page, limit, ...filters } = params;
    return await this.adminLogService.getList(page, limit, filters);
  }
}
