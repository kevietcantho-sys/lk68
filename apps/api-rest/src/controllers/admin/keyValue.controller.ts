import { Body, Controller, Get, Post, Query, Request } from '@nestjs/common';
import Joi from 'joi';
import { AuthAdmin, AuthUser } from 'src/decorators';
import { Admin } from 'src/models/Admin';
import { KeyValueService } from 'src/services/keyValue.service';
import { UserService } from 'src/services/user.service';
import { IpAddress } from 'src/utils/ipAddress';
import { validate } from 'src/utils/validate';

@Controller('/admin/keyValue')
export class KeyValueController {
  constructor(
    private keyValueService: KeyValueService,
  ) { }

  // 列表
  @Get('list')
  @AuthAdmin()
  async list(@Query() query: any) {
    const { page = 1, limit = 10 } = query;

    const params: {
      page:number,
      limit:number,
      keyword:string,
    } = validate(query, {
      page: Joi.number().required(),
      limit: Joi.number().required(),
    })
    return await this.keyValueService.geList(params.page, params.limit,params.keyword);
  }

  // 列表
  @Post('save')
  @AuthAdmin()
  async save(@AuthUser() user: Admin,@Body() body,@Request() req,@IpAddress() clinetIp: string) {
    const params: {
      id:number,
      value:string,
      remark:string,
    } = validate(body, {
      id: Joi.number().required(),
      value: Joi.string(),
      remark: Joi.string(),
    })
    const requestInfo = {
      method: req.method,
      url: req.originalUrl,
      headers: req.headers,
      body: req.body,
      query: req.query,
    };
    return await this.keyValueService.save(params.id, params.value,params.remark,user,requestInfo,clinetIp);
  }
}
