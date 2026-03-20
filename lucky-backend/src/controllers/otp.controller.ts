import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import Joi from 'joi';
import { OtpMode } from 'src/constants/OtpMode';
import { OtpType } from 'src/constants/OtpType';
import { AuthUser } from 'src/decorators';
import { OptionalJwtAuthGuard } from 'src/decorators/optional-jwt-auth.guard';
import { APIException } from 'src/exceptions';
import { User } from 'src/models/User';
import { OtpService } from 'src/services/otp.service';
import { validate } from 'src/utils/validate';

@Controller('/otp')
export class OtpController {
  constructor(
    private otpService: OtpService,
  ) {}

  @Post('send')
  @UseGuards(OptionalJwtAuthGuard)
  async send(@Body() body: any, @AuthUser() user?: User) {
    const params: {
      type: OtpType,
      phone?: string,
      country_code?: string,
    } = validate(body, {
      type: Joi.string().valid(
        OtpType.LOGIN,
        OtpType.REGISTER,
        OtpType.RESET_PASSWORD,
        OtpType.WITHDRAW
      ).required(),
      phone: Joi.string().trim().when('type', {
        is: Joi.string().valid(OtpType.LOGIN, OtpType.REGISTER, OtpType.RESET_PASSWORD),
        then: Joi.required(),
        otherwise: Joi.optional(),
      }),
      country_code: Joi.string().trim().when('type', {
        is: Joi.string().valid(OtpType.LOGIN, OtpType.REGISTER, OtpType.RESET_PASSWORD),
        then: Joi.optional().default('+84'),
        otherwise: Joi.optional(),
      }),
    });

    let fullPhone: string;

    // For withdraw type, use current user's phone
    if (params.type === OtpType.WITHDRAW) {
      if (!user) {
        throw new APIException('Authentication required for withdraw OTP');
      }
      fullPhone = `${user.country_code}${user.phone}`;
    } else {
      fullPhone = `${params.country_code}${params.phone}`;
    }

    await this.otpService.generateAndSend(OtpMode.PHONE, fullPhone);

    return true;
  }
}
