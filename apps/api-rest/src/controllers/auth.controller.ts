import { APIException } from 'src/exceptions';
import { Body, Controller, Post, Req } from '@nestjs/common';
import { AuthService } from 'src/services/auth.service';
import { RoleType } from 'src/constants/RoleType';
import { validateHash } from 'src/utils/hash';
import { UserService } from 'src/services/user.service';
import { UserLoginReqDto } from 'src/models/dto/UserLoginReqDto';
import Joi from 'joi';
import { IpAddress } from 'src/utils/ipAddress';
import { validate } from 'src/utils/validate';

@Controller('/auth')
export class AuthController {
  constructor(
    private userService: UserService,
    private authService: AuthService,
  ) { }

  @Post('register')
  async register(@Body() body, @IpAddress() ip: string) {
    console.log(body);

    const params: {
      username: string,
      phone: string,
      country_code: string,
      realname: string,
      password: string,
      referral: string,
    } = validate(body, {
      username: Joi.string().trim().required(),
      phone: Joi.string().trim().required(),
      country_code: Joi.string().trim().optional().default('+84'),
      realname: Joi.string().trim().required(),
      password: Joi.string().trim().required(),
    })

    const user = await this.userService.register(params.username, params.phone, params.country_code, params.realname, params.password, ip, params.referral);
    const userInfo =  await this.userService.getUserById(user.id);

    const {expiresIn, accessToken} = await this.authService.createAccessToken({
      userId: user.id,
      role: RoleType.USER,
    });

    return {
      user: userInfo,
      token: accessToken,
    };
  }

  @Post('login')
  async login(@Body() body, @IpAddress() ip: string, @Req() req: Request) {
    const params: {
      type: string,
      account: string,
      password?: string,
      country_code: string,
      otp?: string,
    } = validate(body, {
      type: Joi.string().trim().valid('username', 'phone').default('username'),
      account: Joi.string().trim().required(),
      password: Joi.string().trim().allow('').optional(),
      country_code: Joi.string().trim().optional().default('+84'),
      otp: Joi.string().trim().when('type', {
        is: 'phone',
        then: Joi.string().required(),
        otherwise: Joi.optional(),
      }),
    })

    const userAgent = req.headers['user-agent'];
    const user = await this.userService.login(params.type, params.account, params.password, ip, userAgent, params.country_code, params.otp);
    const userInfo =  await this.userService.getUserById(user.id);

    const {expiresIn, accessToken} = await this.authService.createAccessToken({
      userId: user.id,
      role: RoleType.USER,
    });

    return {
      user: userInfo,
      token: accessToken,
    };
  }

  @Post('reset-password')
  async resetPassword(@Body() body, @IpAddress() ip: string, @Req() req: Request) {
    const params: {
      phone: string,
      country_code: string,
      password: string,
      otp: string,
    } = validate(body, {
      phone: Joi.string().trim().required(),
      country_code: Joi.string().trim().optional().default('+84'),
      password: Joi.string().trim().min(6).required(),
      otp: Joi.string().trim().required(),
    })

    await this.userService.resetPassword(params.phone, params.country_code, params.password, params.otp);

    return true;
  }
}
