import { Controller, Get, Query, Headers } from '@nestjs/common';
import Joi from 'joi';
import { AnnouncementService } from 'src/services/announcement.service';
import { validate } from 'src/utils/validate';

@Controller('/announcement')
export class AnnouncementController {
  constructor(private announcementService: AnnouncementService) {}

  /**
   * Get active announcements list
   */
  @Get('list')
  async list(@Query() query: any, @Headers('lang') lang?: string) {
    const params: {
      page: number;
      limit: number;
    } = validate(query, {
      page: Joi.number().optional(),
      limit: Joi.number().optional(),
    });

    const language = lang || 'en-US';

    return await this.announcementService.getActiveList(
      language,
      params.page || 1,
      params.limit || 10,
    );
  }

  /**
   * Get announcement detail by id
   */
  @Get('detail')
  async detail(@Query() query: any, @Headers('lang') lang?: string) {
    const params: {
      id: number;
    } = validate(query, {
      id: Joi.number().required(),
    });

    const language = lang || 'en-US';

    return await this.announcementService.getById(params.id, language);
  }
}
