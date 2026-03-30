import {Body, Controller, Get, Post, Query, Req} from '@nestjs/common';
import Joi from 'joi';
import {Auth, AuthUser} from 'src/decorators';
import {User} from 'src/models/User';
import {UserService} from 'src/services/user.service';
import { WalletService } from 'src/services/wallet.service';
import {validate} from 'src/utils/validate';

@Controller('/wallet')
export class WalletController {
  constructor(
    private walletService: WalletService,
  ) {
  }

  @Get('info')
  @Auth()
  async wallet(@AuthUser() user: User) {
    return await this.walletService.getUserWallet(user.id);
  }

  @Get('logs')
  @Auth()
  async walletLogs(@AuthUser() user: User, @Query() query) {
    const params: {
      page: number,
      limit: number,
    } = validate(query, {
      page: Joi.number().optional().default(1),
      limit: Joi.number().optional().default(10),
    })

    return await this.walletService.getUserWalletLogs(user.id, params.page, params.limit);
  }

  @Get('payment-gateway')
  async getPaymentGateway() {
    return await this.walletService.getPaymentGateway();
  }

  @Post('create-deposit-order')
  @Auth()
  async createDepositOrder(@AuthUser() user: User, @Body() body) {
    const params: {
      payment_gateway_id: number,
      bank_code: string,
      amount: number,
      return_url: string,
    } = validate(body, {
      payment_gateway_id: Joi.required(),
      bank_code: Joi.optional(),
      amount: Joi.number().min(1).required(),
      return_url: Joi.string().required(),
    })
    return await this.walletService.createDepositOrder(user.id, params.payment_gateway_id, params.bank_code, params.amount, params.return_url);
  }

  @Get('deposit-orders')
  @Auth()
  async getDepositOrders(@AuthUser() user: User, @Query() query) {
    const params: {
      page: number,
      limit: number,
    } = validate(query, {
      page: Joi.number().optional().default(1),
      limit: Joi.number().optional().default(10),
    })
    return await this.walletService.getDepositOrders(user.id, params.page, params.limit);
  }

  @Get('deposit-order-detail')
  @Auth()
  async getDepositOrderDetail(@AuthUser() user: User, @Query() query) {
    const params: {
      order_no: string,
    } = validate(query, {
      order_no: Joi.string().required(),
    })
    return await this.walletService.getDepositOrderDetail(user.id, params.order_no);
  }

  @Get('bank-accounts')
  @Auth()
  async getBankAccounts(@AuthUser() user: User, @Query() query) {
    const params: {
      payment_gateway_id?: number,
    } = validate(query, {
      payment_gateway_id: Joi.number().optional(),
    })
    return await this.walletService.getUserBankAccounts(user.id, params.payment_gateway_id);
  }

  @Post('save-bank-account')
  @Auth()
  async saveBankAccount(@AuthUser() user: User, @Body() body) {
    const params: {
      bank_name: string,
      bank_code?: string,
      account_name: string,
      account_number: string,
      ifsc_code?: string,
      branch_name?: string,
      payment_gateway_id?: number,
      is_default?: number,
    } = validate(body, {
      bank_name: Joi.string().required(),
      bank_code: Joi.string().optional(),
      account_name: Joi.string().required(),
      account_number: Joi.string().required(),
      ifsc_code: Joi.optional(),
      branch_name: Joi.optional(),
      payment_gateway_id: Joi.number().optional(),
      is_default: Joi.optional().default(0),
    })
    return await this.walletService.saveBankAccount(user.id, params);
  }

  @Post('delete-bank-account')
  @Auth()
  async deleteBankAccount(@AuthUser() user: User, @Body() body) {
    const params: {
      id: number,
    } = validate(body, {
      id: Joi.number().required(),
    })
    return await this.walletService.deleteBankAccount(user.id, params.id);
  }

  @Post('create-withdraw-order')
  @Auth()
  async createWithdrawOrder(@AuthUser() user: User, @Body() body) {
    const params: {
      amount: number,
      bank_account_id: number,
      otp: string,
    } = validate(body, {
      amount: Joi.number().min(1).required(),
      bank_account_id: Joi.number().required(),
      otp: Joi.string().trim().required(),
    })
    return await this.walletService.createWithdrawOrder(user.id, params);
  }

  @Get('withdraw-orders')
  @Auth()
  async getWithdrawOrders(@AuthUser() user: User, @Query() query) {
    const params: {
      page: number,
      limit: number,
    } = validate(query, {
      page: Joi.number().optional().default(1),
      limit: Joi.number().optional().default(10),
    })
    return await this.walletService.getWithdrawOrders(user.id, params.page, params.limit);
  }
}
