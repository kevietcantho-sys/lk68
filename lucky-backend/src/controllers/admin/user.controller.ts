import { Body, Controller, Get, Post, Query, Request } from '@nestjs/common';
import { validate } from 'src/utils/validate';
import Joi from 'joi';
import {Auth, AuthAdmin, AuthUser} from 'src/decorators';
import { UserService } from 'src/services/user.service';
import { WalletService } from 'src/services/wallet.service';
import { IpAddress } from 'src/utils/ipAddress';
import { generateRandomCode } from 'src/utils/randomCode';
import { Admin } from 'src/models/Admin';
import {User} from "../../models/User";

@Controller('/admin/user')
export class UserController {
  constructor(
    private userService: UserService,
    private walletService: WalletService,
  ) { }

  // 用户列表
  @Get('list')
  @AuthAdmin()
  async list(@Query() query: any, @AuthUser() admin: Admin) {
    const { page = 1, limit = 10 } = query;
    const params: {
      id: number,
      username: string,
      phone: string,
      realname: string,
      nickname: string,
      invitation_code: string,
      point_sort:string,
    } = validate(query, {
      page: Joi.number().required(),
      limit: Joi.number().required(),
      username: Joi.optional(),
      phone: Joi.optional(),
      realname: Joi.optional(),
      invitation_code: Joi.optional(),
    })
    return await this.userService.getUserList(page, limit, params);
  }

  @Get('detail')
  @AuthAdmin()
  async detail(@Query() query: any) {
    const params = validate(query, {
      user_id: Joi.number().required(),
    });

    return await this.userService.getUserDetailOverview(params.user_id);
  }

  @Get('detail/wallet-logs')
  @AuthAdmin()
  async detailWalletLogs(@Query() query: any) {
    const params = validate(query, {
      user_id: Joi.number().required(),
      page: Joi.number().integer().min(1).default(1),
      limit: Joi.number().integer().min(1).default(20),
      type: Joi.string().valid('deposit', 'withdraw', 'bet', 'win', 'refund', 'bonus', 'penalty').optional().allow('', null),
      start_date: Joi.string().optional().allow('', null),
      end_date: Joi.string().optional().allow('', null),
    });

    return await this.walletService.getUserWalletLogs(
      params.user_id,
      params.page,
      params.limit,
      {
        type: params.type || undefined,
        start_date: params.start_date || undefined,
        end_date: params.end_date || undefined,
      },
    );
  }

  @Get('detail/bet-history')
  @AuthAdmin()
  async detailBetHistory(@Query() query: any) {
    const params = validate(query, {
      user_id: Joi.number().required(),
      page: Joi.number().integer().min(1).default(1),
      limit: Joi.number().integer().min(1).default(20),
      status: Joi.string().valid('pending', 'win', 'lose', 'cancelled', 'refund').optional().allow('', null),
      game_type_code: Joi.string().optional().allow('', null),
      start_date: Joi.string().optional().allow('', null),
      end_date: Joi.string().optional().allow('', null),
    });

    return await this.userService.getUserBetHistory(
      params.user_id,
      params.page,
      params.limit,
      {
        status: params.status || undefined,
        game_type_code: params.game_type_code || undefined,
        start_date: params.start_date || undefined,
        end_date: params.end_date || undefined,
      },
    );
  }

  @Post('update')
  @AuthAdmin()
  async update(
    @Body() body: any,
    @AuthUser() admin: Admin,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const params = validate(body, {
      id: Joi.number().required(),
      username: Joi.string().optional(),
      realname: Joi.string().optional(),
      phone: Joi.string().optional(),
      country_code: Joi.string().optional(),
      password: Joi.string().allow(null, '').optional(),
    });

    const { id, password, ...rest } = params;

    return await this.userService.updateUserByAdmin(id, {
      ...rest,
      password: password ? password : undefined,
    }, admin, {
      method: req.method,
      url: req.originalUrl,
      headers: req.headers,
      body: req.body,
      query: req.query,
    }, clientIp);
  }

  @Post('status')
  @AuthAdmin()
  async updateStatus(
    @Body() body: any,
    @AuthUser() admin: Admin,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const params = validate(body, {
      id: Joi.number().required(),
      is_active: Joi.number().valid(0, 1).required(),
    });

    return await this.userService.updateUserStatusByAdmin(
      params.id,
      params.is_active,
      admin,
      {
        method: req.method,
        url: req.originalUrl,
        headers: req.headers,
        body: req.body,
        query: req.query,
      },
      clientIp,
    );
  }

  @Get('invitation-logs')
  @AuthAdmin()
  async getUserInvitationLogList(
    @Query() query, @AuthUser() admin: Admin
  ) {
    const {page = 1, limit = 10} = query;
    const params: {
      user_id: number,
    } = validate(query, {
      page: Joi.number().required(),
      limit: Joi.number().required(),
    })

    return await this.userService.getUserInvitationLogListBackend(
      page,
      limit,
      params
    );
  }

  @Get('login-logs')
  @AuthAdmin()
  async getLoginLogs(
    @Query() query, @AuthUser() admin: Admin
  ) {
    const {page = 1, limit = 10} = query;
    const params: {
      user_id: number,
      account: string,
      status: string,
      ip_address: string,
    } = validate(query, {
      page: Joi.number().required(),
      limit: Joi.number().required(),
      user_id: Joi.optional(),
      account: Joi.optional(),
      status: Joi.optional(),
      ip_address: Joi.optional(),
    })

    return await this.userService.getLoginLogList(
      page,
      limit,
      params
    );
  }

}
