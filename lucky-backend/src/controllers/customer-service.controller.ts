import { Controller, Get, Query } from '@nestjs/common';
import Joi from 'joi';
import { CustomerServiceService } from 'src/services/customerService.service';
import { validate } from 'src/utils/validate';

@Controller('/customer-service')
export class CustomerServicePublicController {
  constructor(private readonly customerServiceService: CustomerServiceService) {}

  @Get('list')
  async list(@Query() query: any) {
    const params = validate(query, {
      type: Joi.string().max(50).optional(),
    }) as { type?: string };

    return await this.customerServiceService.getAll(params.type);
  }
}
