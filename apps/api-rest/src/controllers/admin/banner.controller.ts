import { Body, Controller, Get, Post, Query, Request } from '@nestjs/common';
import Joi from 'joi';
import { AuthAdmin, AuthUser } from 'src/decorators';
import { Admin } from 'src/models/Admin';
import { BannerService } from 'src/services/banner.service';
import { IpAddress } from 'src/utils/ipAddress';
import { validate } from 'src/utils/validate';

@Controller('/admin/banner')
export class BannerAdminController {
  constructor(private readonly bannerService: BannerService) {}

  @Get('list')
  @AuthAdmin()
  async list(@Query() query: any) {
    const params = validate(query, {
      page: Joi.number().optional().default(1),
      limit: Joi.number().optional().default(10),
      status: Joi.number().integer().valid(0, 1).optional(),
      type: Joi.string().valid('external', 'app').optional(),
      keyword: Joi.string().allow('', null).optional(),
    }) as {
      page: number;
      limit: number;
      status?: number;
      type?: 'external' | 'app';
      keyword?: string | null;
    };

    return await this.bannerService.getList(params.page, params.limit, {
      status: params.status,
      type: params.type,
      keyword: params.keyword || undefined,
    });
  }

  @Get('detail')
  @AuthAdmin()
  async detail(@Query() query: any) {
    const params = validate(query, {
      id: Joi.number().required(),
    }) as { id: number };
    return await this.bannerService.getById(params.id);
  }

  @Post('create')
  @AuthAdmin()
  async create(
    @AuthUser() admin: Admin,
    @Body() body: any,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const params = validate(body, {
      title: Joi.string().max(255).required(),
      image: Joi.string().uri().max(500).required(),
      type: Joi.string().valid('external', 'app').allow('', null).optional(),
      link: Joi.string().max(500).allow('', null).optional(),
      status: Joi.number().integer().valid(0, 1).required(),
    }) as {
      title: string;
      image: string;
      type?: 'external' | 'app' | '' | null;
      link?: string | null;
      status: number;
    };

    const requestInfo = {
      method: req.method,
      url: req.originalUrl,
      headers: req.headers,
      body: req.body,
      query: req.query,
    };

    return await this.bannerService.create(params, admin, requestInfo, clientIp);
  }

  @Post('update')
  @AuthAdmin()
  async update(
    @AuthUser() admin: Admin,
    @Body() body: any,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const params = validate(body, {
      id: Joi.number().required(),
      title: Joi.string().max(255).required(),
      image: Joi.string().uri().max(500).required(),
      type: Joi.string().valid('external', 'app').allow('', null).optional(),
      link: Joi.string().max(500).allow('', null).optional(),
      status: Joi.number().integer().valid(0, 1).required(),
    }) as {
      id: number;
      title: string;
      image: string;
      type?: 'external' | 'app' | '' | null;
      link?: string | null;
      status: number;
    };

    const requestInfo = {
      method: req.method,
      url: req.originalUrl,
      headers: req.headers,
      body: req.body,
      query: req.query,
    };

    const { id, ...payload } = params;
    return await this.bannerService.update(id, payload, admin, requestInfo, clientIp);
  }

  @Post('delete')
  @AuthAdmin()
  async delete(
    @AuthUser() admin: Admin,
    @Body() body: any,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const params = validate(body, {
      id: Joi.number().required(),
    }) as { id: number };

    const requestInfo = {
      method: req.method,
      url: req.originalUrl,
      headers: req.headers,
      body: req.body,
      query: req.query,
    };

    return await this.bannerService.delete(params.id, admin, requestInfo, clientIp);
  }
}
