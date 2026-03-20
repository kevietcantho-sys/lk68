import { Controller, Get, Query } from '@nestjs/common';
import {
  S3Client,
  PutObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { ApiConfigService } from 'src/shared/api-config.service';
import Joi from 'joi';
import { validate } from 'src/utils/validate';

@Controller('/upload')
export class UploadController {

  constructor(
    private apiConfigService: ApiConfigService,
  ) { }

  /**
   * 获取启用的标签列表
   */
  @Get('s3-presigned-url')
  async getS3PresignedUrl(@Query() query) {
    const { filename, filetype } = query;
    const params = validate(query, {
      filename: Joi.string().required(),
      filetype: Joi.any(),
    });

    const s3Client = new S3Client({
      region: this.apiConfigService.awsS3.region,
      credentials: {
        accessKeyId: this.apiConfigService.awsS3.accessKeyId,
        secretAccessKey: this.apiConfigService.awsS3.secretAccessKey,
      },
    });

    const command = new PutObjectCommand({
      Bucket: this.apiConfigService.awsS3.bucket,
      Key: filename,
      ContentType: filetype,
    });
    const url = await getSignedUrl(s3Client, command, { expiresIn: 60 * 60 });

    return {
      url: url,
      filename: filename,
      host: this.apiConfigService.awsS3.host
    };
  }
}
