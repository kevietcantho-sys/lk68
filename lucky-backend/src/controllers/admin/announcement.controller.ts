import { Body, Controller, Get, Post, Query, Request } from '@nestjs/common';
import Joi from 'joi';
import { AuthAdmin } from 'src/decorators';
import { Admin } from 'src/models/Admin';
import { AuthUser } from 'src/decorators';
import { AnnouncementService } from 'src/services/announcement.service';
import { IpAddress } from 'src/utils/ipAddress';
import { validate } from 'src/utils/validate';

@Controller('/admin/announcement')
export class AnnouncementAdminController {
  constructor(private announcementService: AnnouncementService) {}

  /**
   * Get all announcements list
   */
  @Get('list')
  @AuthAdmin()
  async list(@Query() query: any) {
    const params: {
      page: number;
      limit: number;
      status?: number;
      type?: number;
    } = validate(query, {
      page: Joi.number().optional(),
      limit: Joi.number().optional(),
      status: Joi.number().valid(0, 1).optional(),
      type: Joi.number().valid(0, 1, 2, 3).optional(),
    });

    return await this.announcementService.getAdminList(
      params.page || 1,
      params.limit || 10,
      params.status,
      params.type,
    );
  }

  /**
   * Get announcement detail by id with all translations
   */
  @Get('detail')
  @AuthAdmin()
  async detail(@Query() query: any) {
    const params: {
      id: number;
    } = validate(query, {
      id: Joi.number().required(),
    });

    return await this.announcementService.getAdminById(params.id);
  }

  /**
   * Save announcement (create or update)
   */
  @Post('save')
  @AuthAdmin()
  async save(
    @AuthUser() admin: Admin,
    @Body() body: any,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const params: {
      id?: number;
      status: number;
      priority: number;
      type: number;
      publish_time?: Date;
      translations: Array<{ language: string; title: string; content: string }>;
    } = validate(body, {
      id: Joi.number().optional(),
      status: Joi.number().valid(0, 1).required(),
      priority: Joi.number().required(),
      type: Joi.number().valid(0, 1, 2, 3).required(),
      publish_time: Joi.date().optional().allow(null),
      translations: Joi.array()
        .items(
          Joi.object({
            language: Joi.string().valid('en-US', 'zh-TW', 'vi-VN').required(),
            title: Joi.string().max(255).required(),
            content: Joi.string().required(),
          }),
        )
        .required(),
    });

    const requestInfo = {
      method: req.method,
      url: req.originalUrl,
      headers: req.headers,
      body: req.body,
      query: req.query,
    };

    return await this.announcementService.save(params, admin, requestInfo, clientIp);
  }

  /**
   * Delete announcement
   */
  @Post('delete')
  @AuthAdmin()
  async delete(
    @AuthUser() admin: Admin,
    @Body() body: any,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const params: {
      id: number;
    } = validate(body, {
      id: Joi.number().required(),
    });

    const requestInfo = {
      method: req.method,
      url: req.originalUrl,
      headers: req.headers,
      body: req.body,
      query: req.query,
    };

    return await this.announcementService.delete(params.id, admin, requestInfo, clientIp);
  }
}
