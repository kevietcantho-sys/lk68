import { Body, Controller, Get, Post, Query, Request } from '@nestjs/common';
import Joi from 'joi';
import { AuthAdmin, AuthUser } from 'src/decorators';
import { Admin } from 'src/models/Admin';
import { CustomerServiceService } from 'src/services/customerService.service';
import { IpAddress } from 'src/utils/ipAddress';
import { validate } from 'src/utils/validate';

@Controller('/admin/customer-service')
export class CustomerServiceController {
  constructor(private readonly customerServiceService: CustomerServiceService) {}

  @Get('list')
  @AuthAdmin()
  async list(@Query() query: any) {
    const params = validate(query, {
      page: Joi.number().optional().default(1),
      limit: Joi.number().optional().default(10),
    }) as { page: number; limit: number };

    return await this.customerServiceService.getList(params.page, params.limit);
  }

  @Get('detail')
  @AuthAdmin()
  async detail(@Query() query: any) {
    const params = validate(query, {
      id: Joi.number().required(),
    }) as { id: number };

    return await this.customerServiceService.getById(params.id);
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
      type: Joi.string().max(50).required(),
      name: Joi.string().max(100).required(),
      link: Joi.string().max(255).required(),
      remark: Joi.string().allow('', null).max(255).optional(),
    }) as {
      type: string;
      name: string;
      link: string;
      remark?: string | null;
    };

    const requestInfo = {
      method: req.method,
      url: req.originalUrl,
      headers: req.headers,
      body: req.body,
      query: req.query,
    };

    return await this.customerServiceService.create(params, admin, requestInfo, clientIp);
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
      type: Joi.string().max(50).required(),
      name: Joi.string().max(100).required(),
      link: Joi.string().max(255).required(),
      remark: Joi.string().allow('', null).max(255).optional(),
    }) as {
      id: number;
      type: string;
      name: string;
      link: string;
      remark?: string | null;
    };

    const requestInfo = {
      method: req.method,
      url: req.originalUrl,
      headers: req.headers,
      body: req.body,
      query: req.query,
    };

    const { id, ...payload } = params;

    return await this.customerServiceService.update(id, payload, admin, requestInfo, clientIp);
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

    return await this.customerServiceService.delete(params.id, admin, requestInfo, clientIp);
  }
}
