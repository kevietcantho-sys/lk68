import {Body, Controller, Get, Post, Query, Req} from '@nestjs/common';
import Joi from 'joi';
import {RoleType} from 'src/constants/RoleType';
import {Auth, AuthUser} from 'src/decorators';
import {User} from 'src/models/User';
import {AuthService} from 'src/services/auth.service';
import {UserService} from 'src/services/user.service';
import {validate} from 'src/utils/validate';
import {IpAddress} from 'src/utils/ipAddress';

@Controller('/user')
export class UserController {
  constructor(
    private userService: UserService,
    private authService: AuthService,
  ) {
  }

  @Get('info')
  @Auth()
  async info(@AuthUser() user: User) {
    return await this.userService.getUserById(user.id);
  }

  @Post('info-store')
  @Auth()
  async infoStore(@AuthUser() user: User, @Body() body) {
    const params: {
      avatar: string,
      nickname: string,
    } = validate(body, {
      avatar: Joi.string().required(),
      nickname: Joi.string().required(),
    })
    return await this.userService.infoStoreById(user.id, params.nickname, params.avatar);
  }

  @Get('invitation-logs')
  @Auth()
  async getUserInvitationLogList(
    @AuthUser() user: User,
    @Query() query) {
    const {page = 1, limit = 10} = query;
    const params: {
      user_id: number,
    } = validate(query, {
      page: Joi.number().required(),
      limit: Joi.number().required(),
    })

    params.user_id = user.id;

    return await this.userService.getUserInvitationLogList(
      page,
      limit,
      params
    );
  }

  @Post('change-login-password')
  @Auth()
  async changeLoginPassword(@AuthUser() user: User, @Body() body) {
    const params: {
      old_password: string,
      new_password: string,
    } = validate(body, {
      old_password: Joi.string().required(),
      new_password: Joi.string().min(6).required(),
    })

    await this.userService.changeLoginPassword(user.id, params.old_password, params.new_password);

    return true;
  }

  @Post('change-transaction-password')
  @Auth()
  async changeTransactionPassword(@AuthUser() user: User, @Body() body) {
    const params: {
      old_password: string,
      new_password: string,
    } = validate(body, {
      old_password: Joi.string().optional().allow(''),
      new_password: Joi.string().min(6).required(),
    })

    await this.userService.changeTransactionPassword(user.id, params.old_password, params.new_password);

    return true;
  }

  @Get('has-transaction-password')
  @Auth()
  async hasTransactionPassword(@AuthUser() user: User) {
    return await this.userService.hasTransactionPassword(user.id);
  }

}
