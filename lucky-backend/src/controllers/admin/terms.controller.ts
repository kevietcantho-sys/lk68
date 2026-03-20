import { Body, Controller, Get, Post, Query, Request } from '@nestjs/common';
import Joi from 'joi';
import { AuthAdmin, AuthUser } from 'src/decorators';
import { Admin } from 'src/models/Admin';
import { TermsService } from 'src/services/terms.service';
import { IpAddress } from 'src/utils/ipAddress';
import { validate } from 'src/utils/validate';

@Controller('/admin/terms')
export class TermsAdminController {
  constructor(private readonly termsService: TermsService) {}

  @Get('list')
  @AuthAdmin()
  async list(@Query() query: any) {
    const params: { page?: number; limit?: number; status?: number; keyword?: string } = validate(query, {
      page: Joi.number().optional(),
      limit: Joi.number().optional(),
      status: Joi.number().valid(0, 1).optional(),
      keyword: Joi.string().allow('', null).optional(),
    });

    return this.termsService.getAdminList(
      params.page || 1,
      params.limit || 10,
      params.status,
      params.keyword,
    );
  }

  @Get('detail')
  @AuthAdmin()
  async detail(@Query() query: any) {
    const params: { id: number } = validate(query, {
      id: Joi.number().required(),
    });
    return this.termsService.getAdminById(params.id);
  }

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
      version?: string;
      translations: Array<{ language: string; title: string; content: string }>;
    } = validate(body, {
      id: Joi.number().optional(),
      status: Joi.number().valid(0, 1).required(),
      priority: Joi.number().required(),
      version: Joi.string().max(50).allow('', null).optional(),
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

    return this.termsService.save(params, admin, requestInfo, clientIp);
  }

  @Post('delete')
  @AuthAdmin()
  async delete(
    @AuthUser() admin: Admin,
    @Body() body: any,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const params: { id: number } = validate(body, {
      id: Joi.number().required(),
    });

    const requestInfo = {
      method: req.method,
      url: req.originalUrl,
      headers: req.headers,
      body: req.body,
      query: req.query,
    };

    return this.termsService.delete(params.id, admin, requestInfo, clientIp);
  }
}
