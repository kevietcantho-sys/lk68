import { Body, Controller, Get, Post, Query, Request } from '@nestjs/common';
import Joi from 'joi';
import { AuthAdmin, AuthUser } from 'src/decorators';
import { WalletService } from 'src/services/wallet.service';
import { validate } from 'src/utils/validate';
import { Admin } from 'src/models/Admin';
import { AdminLogService } from 'src/services/adminLog.service';
import { IpAddress } from 'src/utils/ipAddress';

@Controller('/admin/wallet')
export class AdminWalletController {
  constructor(
    private walletService: WalletService,
    private adminLogService: AdminLogService,
  ) {}

  /**
   * Get wallet statistics
   */
  @Get('statistics')
  @AuthAdmin()
  async getWalletStatistics() {
    return await this.walletService.getWalletStatistics();
  }

  @Get('list')
  @AuthAdmin()
  async getWallets(
    @Query() query, @AuthUser() admin: Admin
  ) {
    const {page = 1, limit = 10} = query;
    const params: {
      user_id: number,
      username: string,
      phone: string,
    } = validate(query, {
      page: Joi.number().required(),
      limit: Joi.number().required(),
      user_id: Joi.optional(),
      username: Joi.optional(),
      phone: Joi.optional(),
    })

    return await this.walletService.getUserWalletList(
      page,
      limit,
      params
    );
  }

  @Get('logs')
  @AuthAdmin()
  async getWalletLogs(@Query() query: any) {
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

  /**
   * Get all deposit orders
   */
  @Get('deposit-orders')
  @AuthAdmin()
  async getDepositOrders(@Query() query: any) {
    const params = validate(query, {
      page: Joi.number().integer().min(1).default(1),
      limit: Joi.number().integer().min(1).default(10),
      order_no: Joi.string().optional().allow(''),
      user_id: Joi.number().optional().allow(''),
      status: Joi.string().valid('pending', 'success', 'failed', 'expired').optional().allow(''),
      payment_gateway_id: Joi.number().optional().allow(''),
      start_date: Joi.string().optional().allow(''),
      end_date: Joi.string().optional().allow(''),
    });

    return await this.walletService.getAllDepositOrders(params.page, params.limit, params);
  }

  /**
   * Update deposit order remark
   */
  @Post('deposit-orders/update-remark')
  @AuthAdmin()
  async updateDepositOrderRemark(
    @Body() body: any,
    @AuthUser() admin: Admin,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const params = validate(body, {
      id: Joi.number().required(),
      remark: Joi.string().required(),
    });

    await this.walletService.updateDepositOrderRemark(params.id, params.remark);

    await this.adminLogService.saveLog(
      admin,
      'update_deposit_order_remark',
      {
        method: req.method,
        url: req.originalUrl,
        headers: req.headers,
        body: req.body,
        query: req.query,
      },
      clientIp,
    );

    return { success: true };
  }

  /**
   * Get user info for admin topup
   */
  @Get('admin-topup/user')
  @AuthAdmin()
  async getUserInfoForAdminTopup(@Query() query: any) {
    const params = validate(query, {
      user_id: Joi.number().integer().optional(),
      username: Joi.string().optional().allow('', null),
      phone: Joi.string().optional().allow('', null),
    });

    return await this.walletService.getUserInfoForAdminTopup({
      user_id: params.user_id || undefined,
      username: params.username ? params.username.trim() : undefined,
      phone: params.phone ? params.phone.trim() : undefined,
    });
  }

  /**
   * Admin manual topup action
   */
  @Post('admin-topup')
  @AuthAdmin()
  async adminManualTopup(
    @Body() body: any,
    @AuthUser() admin: Admin,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const params = validate(body, {
      user_id: Joi.number().integer().required(),
      type: Joi.string().valid('deposit', 'increase', 'deduct').required(),
      amount: Joi.number().positive().required(),
      remark: Joi.string().max(255).optional().allow('', null),
    });

    const result = await this.walletService.adminManualTopup(admin, {
      user_id: params.user_id,
      type: params.type,
      amount: params.amount,
      remark: params.remark,
    });

    await this.adminLogService.saveLog(
      admin,
      'admin_manual_balance_adjustment',
      {
        method: req.method,
        url: req.originalUrl,
        headers: req.headers,
        body: req.body,
        query: req.query,
      },
      clientIp,
    );

    return result;
  }

  /**
   * Get admin manual adjustment logs
   */
  @Get('admin-topup/logs')
  @AuthAdmin()
  async getAdminTopupLogs(@Query() query: any) {
    const params = validate(query, {
      page: Joi.number().integer().min(1).default(1),
      limit: Joi.number().integer().min(1).max(100).default(10),
      user_id: Joi.number().integer().optional(),
      admin_username: Joi.string().optional().allow('', null),
      type: Joi.string().valid('deposit', 'increase', 'deduct').optional().allow('', null),
      start_date: Joi.string().optional().allow('', null),
      end_date: Joi.string().optional().allow('', null),
    });

    return await this.walletService.getAdminWalletAdjustments(
      params.page,
      params.limit,
      {
        user_id: params.user_id || undefined,
        admin_username: params.admin_username ? params.admin_username.trim() : undefined,
        type: params.type || undefined,
        start_date: params.start_date || undefined,
        end_date: params.end_date || undefined,
      }
    );
  }

  /**
   * Get all withdraw orders
   */
  @Get('withdraw-orders')
  @AuthAdmin()
  async getWithdrawOrders(@Query() query: any) {
    const params = validate(query, {
      page: Joi.number().integer().min(1).default(1),
      limit: Joi.number().integer().min(1).default(10),
      order_no: Joi.string().optional().allow(''),
      user_id: Joi.number().optional().allow(''),
      status: Joi.string().valid('pending', 'processing', 'success', 'failed', 'canceled').optional().allow(''),
      payment_gateway_id: Joi.number().optional().allow(''),
      start_date: Joi.string().optional().allow(''),
      end_date: Joi.string().optional().allow(''),
    });

    return await this.walletService.getAllWithdrawOrders(params.page, params.limit, params);
  }

  /**
   * Review withdraw order
   * Action: 'pass' - approve order and set to processing
   *         'cancelled' - cancel order and refund to user
   */
  @Post('withdraw-orders/review')
  @AuthAdmin()
  async reviewWithdrawOrder(
    @Body() body: any,
    @AuthUser() admin: Admin,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const params = validate(body, {
      order_no: Joi.string().required(),
      action: Joi.string().valid('pass', 'canceled').required(),
      remark: Joi.optional(),
    });

    await this.walletService.reviewWithdrawOrder(params.order_no, params.action, params.remark);

    await this.adminLogService.saveLog(
      admin,
      'review_withdraw_order',
      {
        method: req.method,
        url: req.originalUrl,
        headers: req.headers,
        body: req.body,
        query: req.query,
      },
      clientIp,
    );

    return { success: true };
  }
}
