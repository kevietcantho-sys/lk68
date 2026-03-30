import { Injectable, Logger } from '@nestjs/common';
import { InjectRedis } from '@liaoliaots/nestjs-redis';
import Redis from 'ioredis';
import { APIException } from 'src/exceptions';
import { I18nService } from 'nestjs-i18n';
import { MailService } from './mail.service';
import { ApiConfigService } from 'src/shared/api-config.service';
import { OtpMode } from 'src/constants/OtpMode';
import { SmsAnchorService } from './smsAnchor.service';
import { SmsEngageService } from './smsEngage.service';

export interface OtpConfig {
  length?: number;
  expiryTime?: number; // 秒
  cooldownTime?: number; // 秒
  isNumeric?: boolean;
}

export interface OtpResult {
  otp?: string;
  expiryTime?: number;
}

export interface OtpVerifyResult {
  success: boolean;
  message?: string;
}

@Injectable()
export class OtpService {
  private readonly logger = new Logger(OtpService.name);

  constructor(
    @InjectRedis()
    private readonly redis: Redis,
    private readonly i18n: I18nService,
    private readonly mailService: MailService,
    private readonly smsAnchorService: SmsAnchorService,
    private readonly smsEngageService: SmsEngageService,
    private readonly configService: ApiConfigService,
  ) {}

  /**
   * 生成并发送OTP
   * @param type OTP类型，如：'phone', 'email'.
   * @param identifier 标识符，如：邮箱地址、手机号等
   * @returns OtpResult
   */
  async generateAndSend(
    mode: OtpMode,
    identifier: string
  ): Promise<OtpResult> {
    const length = 6;
    const expiryTime = 600; // 10分钟
    const cooldownTime = 60; // 1分钟
    const isNumeric = true;

    const otpKey = `otp:${mode}:${identifier}`;
    const cooldownKey = `otp_cooldown:${mode}:${identifier}`;

    // 检查冷却时间
    const existingCooldown = await this.redis.get(cooldownKey);
    if (existingCooldown) {
      throw new APIException(this.i18n.t('common.otp.cooldown_active'));
    }

    // 生成OTP
    const otp = this.generateOtp(length, isNumeric);

    if (mode == OtpMode.EMAIL) {
      // Send email
      await this.mailService.sendOTP(identifier, otp);
    } else if (mode == OtpMode.PHONE) {
      // Send sms
      // await this.smsAnchorService.sendOTP(identifier, otp);
      await this.smsEngageService.sendOTP(identifier, otp);
    }

    // 存储OTP
    await this.redis.setex(otpKey, expiryTime, otp);

    // 设置冷却时间
    if (cooldownTime > 0) {
      await this.redis.setex(cooldownKey, cooldownTime, 'true');
    }

    // 记录日志
    this.logger.debug(`OTP generated for ${mode}:${identifier}: ${otp}`);

    return {
      otp,
      expiryTime
    };
  }

  /**
   * 验证OTP
   * @param type OTP类型
   * @param identifier 标识符
   * @param otp 用户输入的OTP
   * @param deleteAfterVerify 验证成功后是否删除OTP
   * @returns OtpVerifyResult
   */
  async verify(
    mode: OtpMode,
    identifier: string,
    otp: string,
    deleteAfterVerify: boolean = true
  ): Promise<boolean> {
    const otpKey = `otp:${mode}:${identifier}`;

    const storedOtp = await this.redis.get(otpKey);

    if (this.configService.isDevelopment && otp === '123456') {
      return true
    }

    if (!storedOtp) {
      throw new APIException(this.i18n.t('common.otp.not_found_or_expired'))
    }

    if (storedOtp !== otp) {
      throw new APIException(this.i18n.t('common.otp.invalid'))
    }

    // 验证成功，删除OTP
    if (deleteAfterVerify) {
      await this.redis.del(otpKey);
    }

    this.logger.debug(`OTP verified successfully for ${mode}:${identifier}`);

    return true;
  }

  /**
   * 生成OTP
   * @param length OTP长度
   * @param isNumeric 是否为纯数字
   * @returns string
   */
  private generateOtp(length: number, isNumeric: boolean): string {
    if (isNumeric) {
      const min = Math.pow(10, length - 1);
      const max = Math.pow(10, length) - 1;
      return Math.floor(Math.random() * (max - min + 1) + min).toString();
    } else {
      const chars = 'ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
      let result = '';
      for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      return result;
    }
  }
}
