import { Body, Controller, Get, Post, Query, Request } from '@nestjs/common';
import Joi from 'joi';
import { AuthAdmin, AuthUser } from 'src/decorators';
import { Admin } from 'src/models/Admin';
import { KeyValueService } from 'src/services/keyValue.service';
import { UserService } from 'src/services/user.service';
import { IpAddress } from 'src/utils/ipAddress';
import { validate } from 'src/utils/validate';

@Controller('/config')
export class ConfigController {
  constructor(
    private keyValueService: KeyValueService,
  ) { }

  // 列表
  @Get('usdtReceivingAddress')
  async usdtReceivingAddress() {

    return await this.keyValueService.getByKey('usdt_receiving_address');
  }


}
