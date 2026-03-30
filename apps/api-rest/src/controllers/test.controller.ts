import { Controller, Get, Query } from '@nestjs/common';
import { I18nService } from 'nestjs-i18n';
import { APIException } from 'src/exceptions';

@Controller('test')
export class TestController {
  constructor(private readonly i18n: I18nService) {}

  @Get('lang')
  lang() {
    return {
      error: this.i18n.t('common.auth.account_exists'),
    };
  }
}
