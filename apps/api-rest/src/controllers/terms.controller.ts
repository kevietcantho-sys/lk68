import { Controller, Get, Headers, Query } from '@nestjs/common';
import Joi from 'joi';
import { TermsService } from 'src/services/terms.service';
import { validate } from 'src/utils/validate';

@Controller('/terms')
export class TermsController {
  constructor(private readonly termsService: TermsService) {}

  @Get('list')
  async list(@Query() query: any, @Headers('lang') lang?: string) {
    const params: { page?: number; limit?: number } = validate(query, {
      page: Joi.number().optional(),
      limit: Joi.number().optional(),
    });
    const language = lang || 'en-US';
    return this.termsService.getActiveList(language, params.page || 1, params.limit || 10);
  }

  @Get('detail')
  async detail(@Query() query: any, @Headers('lang') lang?: string) {
    const params: { id: number } = validate(query, {
      id: Joi.number().required(),
    });
    const language = lang || 'en-US';
    return this.termsService.getById(params.id, language);
  }
}
