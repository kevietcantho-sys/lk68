import { Controller, Get, Query } from '@nestjs/common';
import Joi from 'joi';
import { BannerService } from 'src/services/banner.service';
import { validate } from 'src/utils/validate';

@Controller('/banner')
export class BannerController {
  constructor(private readonly bannerService: BannerService) {}

  @Get('list')
  async list(@Query() query: any) {
    const params = validate(query, {
      limit: Joi.number().optional(),
    }) as { limit?: number };

    return await this.bannerService.getEnabledBanners(params.limit);
  }
}
