import {
  Controller,
  Post,
  Body,
  Get,
  Query,
  ValidationPipe
} from '@nestjs/common';
import { IsString, IsOptional, IsNumber, Min, Max } from 'class-validator';
import { LiveService, LiveStreamUrls } from '../services/live.service';
import { APIException } from 'src/exceptions';
import { I18nService } from 'nestjs-i18n';

class ValidateStreamDto {
  @IsString()
  url: string;

  @IsOptional()
  @IsString()
  key?: string;
}

@Controller('live')
export class LiveController {
  constructor(
    private readonly liveService: LiveService,
    private readonly i18n: I18nService
  ) {}

  /**
   * 创建直播流
   */
  @Post('create')
  async createLive(
    @Body() body: any
  ): Promise<LiveStreamUrls> {
    try {
      return await this.liveService.createLive(body.streamName);
    } catch (error) {
      throw new APIException(this.i18n.t('common.errors.failed_to_create_live_stream'));
    }
  }

  /**
   * 验证流URL
   */
  @Post('validate')
  async validateStream(
    @Body(ValidationPipe) validateData: ValidateStreamDto
  ): Promise<{ valid: boolean; message?: string }> {
    const key = validateData.key || 'your-stream-key';
    const isValid = this.liveService.validateStreamUrl(validateData.url, key);

    return {
      valid: isValid,
      message: isValid ? '流URL有效' : '流URL无效或已过期'
    };
  }

  /**
   * 获取流信息
   */
  @Get('info')
  async getStreamInfo(@Query('url') url: string) {
    if (!url) {
      throw new APIException(this.i18n.t('common.errors.url_parameter_required'));
    }

    const info = this.liveService.getStreamInfo(url);

    if (!info) {
      throw new APIException(this.i18n.t('common.errors.cannot_parse_stream_url'));
    }

    // 添加可读的过期时间
    const expireDate = new Date(info.expireTime * 1000);

    return {
      ...info,
      expireDate: expireDate.toISOString(),
      isExpired: info.expireTime < Math.floor(Date.now() / 1000)
    };
  }
}
