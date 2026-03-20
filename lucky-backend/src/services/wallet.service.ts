import {Injectable, Logger} from "@nestjs/common";
import {InjectRepository} from "@nestjs/typeorm";
import moment from "moment";
import {APIException} from "src/exceptions";
import {KeyValue} from "src/models/KeyValue";
import {User} from "src/models/User";
import {ApiConfigService} from "src/shared/api-config.service";
import {generateRandomCode} from "src/utils/randomCode";
import {isEmptyValue} from "src/utils/validate";
import {Between, DataSource, IsNull, LessThanOrEqual, Like, Not} from "typeorm";
import {MoreThan} from "typeorm";
import {EntityManager, In, Repository} from "typeorm";
import * as geoip from "geoip-lite";
import {IsDel} from "src/constants/IsDel";
import {InjectRedis} from "@liaoliaots/nestjs-redis";
import Redis from "ioredis";
import {isNotEmpty} from "class-validator";
import {randomBytes} from "crypto";
import {UserInvitationLog} from "../models/UserInvitationLog";
import {UserLoginLog} from "../models/UserLoginLog";
import {UserWallet} from "../models/UserWallet";
import {UserWalletLog} from "../models/UserWalletLog";
import { OtpService } from './otp.service';
import { I18nService } from "nestjs-i18n";
import { generateHash, validateHash } from "src/utils/hash";
import { predicate } from "src/utils/predicate";
import { MailService } from "src/services/mail.service";
import { PaymentGateway } from "../models/PaymentGateway";
import { DepositOrder } from "../models/DepositOrder";
import { KvType } from "src/constants/KvType";
import { KeyValueService } from "./keyValue.service";
import { UserBankAccount } from "../models/UserBankAccount";
import { DepositOrderStatus } from "../constants/DepositOrderStatus";
import { WithdrawOrder } from "../models/WithdrawOrder";
import { WithdrawOrderStatus } from "../constants/WithdrawOrderStatus";
import { BestpayService } from "./bestpay.service";
import { RubikpayService } from "./rubikpay.service";
import { Currency } from "src/constants/Currency";
import Decimal from "decimal.js";
import { PaymentGatewayType } from "src/constants/PaymentGatewayType";
import { WalletLogType } from "src/constants/WalletLogType";
import { AdminWalletAdjustmentType } from "src/constants/AdminWalletAdjustmentType";
import { AdminWalletAdjustment } from "../models/AdminWalletAdjustment";
import { Admin } from "../models/Admin";
import { OtpMode } from "src/constants/OtpMode";

@Injectable()
export class WalletService {
  private readonly logger = new Logger(WalletService.name);

  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRedis()
    private readonly redis: Redis,
    @InjectRepository(UserWallet)
    private userWalletRepository: Repository<UserWallet>,
    @InjectRepository(UserWalletLog)
    private userWalletLogRepository: Repository<UserWalletLog>,
    @InjectRepository(AdminWalletAdjustment)
    private adminWalletAdjustmentRepository: Repository<AdminWalletAdjustment>,
    @InjectRepository(PaymentGateway)
    private paymentGatewayRepository: Repository<PaymentGateway>,
    @InjectRepository(DepositOrder)
    private depositOrderRepository: Repository<DepositOrder>,
    @InjectRepository(UserBankAccount)
    private userBankAccountRepository: Repository<UserBankAccount>,
    @InjectRepository(WithdrawOrder)
    private withdrawOrderRepository: Repository<WithdrawOrder>,
    private readonly i18n: I18nService,
    private readonly keyValueService: KeyValueService,
    private apiConfigService: ApiConfigService,
    private readonly bestpayService: BestpayService,
    private readonly rubikpayService: RubikpayService,
    private readonly otpService: OtpService,
    private readonly dataSource: DataSource,
  ) {
  }

  async getUserWallet(userId: number) {
    let wallet = await this.userWalletRepository.findOne({
      where: { user_id: userId }
    });

    if (!wallet) {
      wallet = new UserWallet();
      wallet.user_id = userId;
      wallet.balance = 0;
      wallet.frozen_balance = 0;
      wallet.created_at = moment().toDate();
      wallet.updated_at = moment().toDate();

      await this.userWalletRepository.save(wallet);
    }

    return {
      ...wallet,
      total_balance: new Decimal(wallet.balance || 0).plus(wallet.frozen_balance || 0).toFixed(3),
    };
  }

  async getUserWalletLogs(
    userId: number,
    page: number,
    limit: number,
    filters: { type?: WalletLogType | string; start_date?: string; end_date?: string } = {}
  ): Promise<{ list: UserWalletLog[]; total: number }> {
    const qb = this.userWalletLogRepository
      .createQueryBuilder('log')
      .where('log.user_id = :userId', { userId })
      .orderBy('log.id', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    if (filters.type) {
      qb.andWhere('log.type = :type', { type: filters.type });
    }

    if (filters.start_date) {
      const start = moment(filters.start_date).startOf('day');
      if (start.isValid()) {
        qb.andWhere('log.created_at >= :startDate', { startDate: start.toDate() });
      }
    }

    if (filters.end_date) {
      const end = moment(filters.end_date).endOf('day');
      if (end.isValid()) {
        qb.andWhere('log.created_at <= :endDate', { endDate: end.toDate() });
      }
    }

    const [list, total] = await qb.getManyAndCount();

    return {
      list,
      total,
    };
  }

  async getPaymentGateway() {
    const gateways = await this.paymentGatewayRepository.find({
      where: { status: 1 },
    });

    return gateways;
  }

  async createDepositOrder(userId: number, payment_gateway_id: number, bank_code: string, amount: number, return_url: string) {
    const gateway = await this.paymentGatewayRepository.findOne({
      where: { id: payment_gateway_id, status: 1 }
    });

    if (!gateway) {
      throw new APIException(this.i18n.t('common.errors.payment_gateway_not_found_or_disabled'));
    }

    if (amount < Number(gateway.min_deposit) || amount > Number(gateway.max_deposit)) {
      throw new APIException(this.i18n.t('common.errors.deposit_amount_must_between', {
        args: { minAmount: gateway.min_deposit, maxAmount: gateway.max_deposit }
      }));
    }
    const chipRate = await this.keyValueService.getValue(KvType.CHIP_RATE);

    const orderNo = `DO${moment().format('YYMMDD')}${Math.random().toString(36).substring(2, 9).toUpperCase()}`;

    const depositOrder = new DepositOrder();
    depositOrder.user_id = userId;
    depositOrder.order_no = orderNo;
    depositOrder.bank_code = bank_code;
    depositOrder.amount = amount;
    depositOrder.pay_amount = new Decimal(chipRate).mul(new Decimal(amount)).toNumber();
    depositOrder.pay_currency = Currency.VND;
    depositOrder.payment_gateway_id = payment_gateway_id;
    depositOrder.status = DepositOrderStatus.PENDING;
    depositOrder.expired_at = moment().add(30, 'minutes').toDate();

    // Generate payment URL based on gateway type
    let payUrl = '';
    try {
      if (gateway.type === PaymentGatewayType.BESTPAY88) {
        payUrl = await this.bestpayService.createDepositOrder({
          apiHost: gateway.api_host,
          orderNo: orderNo,
          productId: '1', // Default product ID, can be configured
          productName: 'Deposit',
          currency: 'VND',
          oriPrice: depositOrder.pay_amount,
          channelCode: 'vn-bank', // Default channel, can be configured based on gateway settings
          returnUrl: return_url,
          notifyUrl: `${this.apiConfigService.appConfig.apiUrl}/api/callback/deposit`,
          mchId: gateway.merchant_code,
          apiKey: gateway.api_key,
        });
      } else if (gateway.type === PaymentGatewayType.RUBIKPAY) {
        payUrl = await this.rubikpayService.createDepositOrder({
          apiHost: gateway.api_host,
          merchantCode: gateway.merchant_code,
          apiKey: gateway.api_key,
          secretKey: gateway.api_secret,
          transactionCode: orderNo,
          transactionAmount: depositOrder.pay_amount,
          paymentCode: gateway.payment_code,
          userId: userId.toString(),
          currencyCode: depositOrder.pay_currency,
          returnUrl: return_url,
          callbackUrl: `${this.apiConfigService.appConfig.apiUrl}/api/callback/deposit`,
          bankCode: depositOrder.bank_code,
        });
      } else {
        throw new APIException(this.i18n.t('common.errors.unsupported_payment_gateway_type', {
          args: { type: gateway.type }
        }));
      }
    } catch (error) {
      this.logger.error(`Failed to create payment order: ${error.message}`, error.stack);
      throw new APIException(this.i18n.t('common.errors.failed_to_create_payment_order', {
        args: { message: error.message }
      }));
    }

    depositOrder.pay_url = payUrl;

    await this.depositOrderRepository.save(depositOrder);

    return depositOrder;
  }

  /**
   * Process single deposit order - query payment gateway and handle payment result
   */
  async processDepositOrder(orderNo: string) {
    // Query order with write lock to prevent concurrent processing
    const order = await this.depositOrderRepository.findOne({
      where: { order_no: orderNo },
      relations: ['payment_gateway'],
    });

    // Query payment gateway to check actual status
    let paymentSuccess = false;
    let paymentOrderNo: string | null = null;

    switch (order.payment_gateway.type) {
      case PaymentGatewayType.BESTPAY88:
        const bestpayResult = await this.bestpayService.queryOrder({
          apiHost: order.payment_gateway.api_host,
          orderNo: order.order_no,
          mchId: order.payment_gateway.merchant_code,
          apiKey: order.payment_gateway.api_key,
        });

        if (bestpayResult) {
          paymentSuccess = bestpayResult.status == 1;
          paymentOrderNo = bestpayResult.orderNo;
        }
        break;

      case PaymentGatewayType.RUBIKPAY:
        const rubikpayResult = await this.rubikpayService.queryOrder({
          apiHost: order.payment_gateway.api_host,
          merchantCode: order.payment_gateway.merchant_code,
          apiKey: order.payment_gateway.api_key,
          secretKey: order.payment_gateway.api_secret,
          transactionCode: order.order_no,
        });

        if (rubikpayResult) {
          paymentSuccess = this.rubikpayService.isTransactionSuccess(rubikpayResult.status);
          paymentOrderNo = rubikpayResult.transaction_no;
        }
        break;

      default:
        this.logger.warn(`Unsupported payment gateway type: ${order.payment_gateway.type}`);
        return;
    }

    await this.dataSource.transaction(async (manager) => {
      // Query order with write lock to prevent concurrent processing
      const order = await manager.findOne(DepositOrder, {
        where: { order_no: orderNo },
        lock: { mode: 'pessimistic_write' }
      });

      if (!order) {
        this.logger.warn(`Order ${orderNo} not found`);
        return;
      }

      // Skip if order is already processed
      if (order.status !== DepositOrderStatus.PENDING) {
        this.logger.log(`Order ${orderNo} already processed, status: ${order.status}`);
        return;
      }

      // Process based on payment status
      if (paymentSuccess) {
        // Payment successful - process deposit
        this.logger.log(`Order ${order.order_no} was paid, updating to success`);

        // Update order status
        order.status = DepositOrderStatus.SUCCESS;
        order.paid_at = moment().toDate();
        order.out_order_no = paymentOrderNo;
        await manager.save(DepositOrder, order);

        // Update user wallet balance
        const wallet = await manager.findOne(UserWallet, {
          where: { user_id: order.user_id },
          lock: { mode: 'pessimistic_write' }
        });

        const balanceBefore = Number(wallet.balance);
        wallet.balance = new Decimal(balanceBefore).add(order.amount).toNumber();
        await manager.save(UserWallet, wallet);

        // Create wallet log
        const walletLog = new UserWalletLog();
        walletLog.user_id = order.user_id;
        walletLog.type = WalletLogType.DEPOSIT;
        walletLog.amount = order.amount;
        walletLog.before = balanceBefore;
        walletLog.after = Number(wallet.balance);
        walletLog.description = `Deposit order ${order.order_no}`;
        walletLog.created_at = moment().toDate();
        await manager.save(UserWalletLog, walletLog);

        this.logger.log(`Order ${order.order_no} processed successfully, added ${order.amount} to wallet`);
      } else if (moment(order.expired_at).isBefore(moment())) {
        order.status = DepositOrderStatus.EXPIRED;
        order.remark = `Order expired`;
        await manager.save(DepositOrder, order);
      }
    });
  }

  /**
   * Check all pending deposit orders (scheduled task)
   */
  async checkDepositOrders() {
    try {
      // Query all pending orders
      const orders = await this.depositOrderRepository.find({
        where: {
          status: DepositOrderStatus.PENDING,
        },
        select: ['order_no', 'expired_at'],
      });

      this.logger.log(`Found ${orders.length} pending orders to check`);

      for (const order of orders) {
        // Check if order has expired
        if (moment(order.expired_at).isBefore(moment())) {
          await this.processDepositOrder(order.order_no);
        }
      }

      this.logger.log('Deposit order check completed');
    } catch (error) {
      this.logger.error(`Failed to check deposit orders: ${error.message}`, error.stack);
    }
  }

  async getDepositOrders(userId: number, page: number, limit: number) {
    const [list, total] = await this.depositOrderRepository.findAndCount({
      where: { user_id: userId },
      relations: ['payment_gateway'],
      skip: (page - 1) * limit,
      take: limit,
      order: { id: 'DESC' }
    });

    return { list, total };
  }

  async getDepositOrderDetail(userId: number, orderNo: string) {
    const order = await this.depositOrderRepository.findOne({
      where: { order_no: orderNo, user_id: userId },
      relations: ['payment_gateway'],
    });

    if (!order) {
      throw new APIException(this.i18n.t('common.errors.deposit_order_not_found'));
    }

    return order;
  }

  async getUserBankAccounts(userId: number, paymentGatewayId?: number) {
    const where: any = { user_id: userId, is_deleted: 0 };

    if (paymentGatewayId) {
      where.payment_gateway_id = paymentGatewayId;
    }

    const accounts = await this.userBankAccountRepository.find({
      where,
      relations: ['payment_gateway'],
      order: { is_default: 'DESC', id: 'DESC' }
    });

    return accounts;
  }

  async saveBankAccount(userId: number, data: { bank_name: string, bank_code?: string, account_name: string, account_number: string, ifsc_code?: string, branch_name?: string, payment_gateway_id?: number, is_default?: number }) {
    if (data.is_default === 1) {
      await this.userBankAccountRepository.update(
        { user_id: userId, is_deleted: 0 },
        { is_default: 0 }
      );
    }

    const bankAccount = new UserBankAccount();
    bankAccount.user_id = userId;
    bankAccount.bank_name = data.bank_name;
    bankAccount.bank_code = data.bank_code || null;
    bankAccount.account_name = data.account_name;
    bankAccount.account_number = data.account_number;
    bankAccount.ifsc_code = data.bank_code || null;
    bankAccount.branch_name = data.branch_name || null;
    bankAccount.payment_gateway_id = data.payment_gateway_id || null;
    bankAccount.is_default = data.is_default || 0;

    await this.userBankAccountRepository.save(bankAccount);

    return bankAccount;
  }

  async deleteBankAccount(userId: number, accountId: number) {
    const account = await this.userBankAccountRepository.findOne({
      where: { id: accountId, user_id: userId, is_deleted: 0 }
    });

    if (!account) {
      throw new APIException(this.i18n.t('common.errors.bank_account_not_found'));
    }

    account.is_deleted = 1;
    await this.userBankAccountRepository.save(account);

    return { success: true };
  }

  async createWithdrawOrder(userId: number, data: { amount: number, bank_account_id: number, otp: string }) {
    const user = await this.userRepository.findOne({ where: { id: userId } });

    if (!user) {
      throw new APIException(this.i18n.t('common.errors.user_not_found'));
    }

    if (!data.otp) {
      throw new APIException(this.i18n.t('common.auth.otp_required'));
    }

    const fullPhone = `${user.country_code}${user.phone}`;
    await this.otpService.verify(OtpMode.PHONE, fullPhone, data.otp);

    const bankAccount = await this.userBankAccountRepository.findOne({
      where: { id: data.bank_account_id, user_id: userId, is_deleted: 0, status: 1 },
      relations: ['payment_gateway']
    });

    if (!bankAccount) {
      throw new APIException(this.i18n.t('common.errors.bank_account_not_found_or_disabled'));
    }

    if (!bankAccount.payment_gateway) {
      throw new APIException(this.i18n.t('common.errors.payment_gateway_not_configured'));
    }

    // Validate withdraw amount range
    if (data.amount < Number(bankAccount.payment_gateway.min_withdraw) || data.amount > Number(bankAccount.payment_gateway.max_withdraw)) {
      throw new APIException(this.i18n.t('common.errors.withdraw_amount_must_between', {
        args: { minAmount: bankAccount.payment_gateway.min_withdraw, maxAmount: bankAccount.payment_gateway.max_withdraw }
      }));
    }

    // Use transaction to ensure atomicity
    return await this.dataSource.transaction(async (manager) => {
      // Lock wallet for update
      const wallet = await manager.findOne(UserWallet, {
        where: { user_id: userId },
        lock: { mode: 'pessimistic_write' }
      });

      if (!wallet) {
        throw new APIException(this.i18n.t('common.errors.wallet_not_found'));
      }

      if (new Decimal(wallet.balance).lessThan(data.amount)) {
        throw new APIException(this.i18n.t('common.errors.insufficient_balance'));
      }

      const chipRate = await this.keyValueService.getValue(KvType.CHIP_RATE);

      const orderNo = `WO${moment().format('YYMMDD')}${Math.random().toString(36).substring(2, 9).toUpperCase()}`;

      // Deduct from balance and add to frozen_balance
      const balanceBefore = Number(wallet.balance);
      const frozenBefore = Number(wallet.frozen_balance);
      wallet.balance = new Decimal(balanceBefore).sub(data.amount).toNumber();
      wallet.frozen_balance = new Decimal(frozenBefore).add(data.amount).toNumber();
      await manager.save(UserWallet, wallet);

      // Create withdraw order
      const withdrawOrder = new WithdrawOrder();
      withdrawOrder.user_id = userId;
      withdrawOrder.order_no = orderNo;
      withdrawOrder.amount = data.amount;
      withdrawOrder.pay_amount = new Decimal(chipRate).mul(new Decimal(data.amount)).toNumber();
      withdrawOrder.pay_currency = Currency.VND;
      withdrawOrder.bank_account_id = data.bank_account_id;
      withdrawOrder.payment_gateway_id = bankAccount.payment_gateway_id;
      withdrawOrder.status = WithdrawOrderStatus.PENDING;
      withdrawOrder.requested_at = moment().toDate();

      // Auto pass review
      if (data.amount < 10000) {
        withdrawOrder.status = WithdrawOrderStatus.PROCESSING;
      }

      await manager.save(WithdrawOrder, withdrawOrder);

      this.logger.log(`Withdraw order ${orderNo} created, amount ${data.amount} frozen`);

      return withdrawOrder;
    });
  }

  async getWithdrawOrders(userId: number, page: number, limit: number) {
    const [list, total] = await this.withdrawOrderRepository.findAndCount({
      where: { user_id: userId, is_deleted: 0 },
      relations: ['bank_account'],
      skip: (page - 1) * limit,
      take: limit,
      order: { id: 'DESC' }
    });

    return { list, total };
  }

  /**
   * Process withdraw orders - submit processing orders to payment gateway
   */
  async processWithdrawOrders() {
    try {
      // Query all processing orders
      const orders = await this.withdrawOrderRepository.find({
        where: {
          status: WithdrawOrderStatus.PROCESSING,
        },
        relations: ['payment_gateway', 'bank_account', 'user'],
      });

      this.logger.log(`Found ${orders.length} processing withdraw orders to submit`);

      for (const order of orders) {
        try {
          if (!order.payment_gateway) {
            this.logger.warn(`Order ${order.order_no} has no payment gateway configured`);
            continue;
          }

          if (!order.bank_account) {
            this.logger.warn(`Order ${order.order_no} has no bank account configured`);
            continue;
          }

          // Submit to payment gateway based on type
          if (order.payment_gateway.type === PaymentGatewayType.BESTPAY88) {
            await this.bestpayService.createWithdrawOrder({
              apiHost: order.payment_gateway.api_host,
              orderNo: order.order_no,
              withdrawType: '2002', // Bank card
              amount: order.pay_amount,
              currency: Currency.VND,
              realName: order.bank_account.account_name,
              notifyUrl: `${this.apiConfigService.appConfig.apiUrl}/api/callback/withdraw`,
              bankNo: order.bank_account.bank_code,
              ifsc: order.bank_account.ifsc_code,
              mchId: order.payment_gateway.merchant_code,
              apiKey: order.payment_gateway.api_key,
            });

            // Update order status to SUBMITTED after successful submission
            order.status = WithdrawOrderStatus.SUBMITTED;
            order.processed_at = moment().toDate();
            await this.withdrawOrderRepository.save(order);

            this.logger.log(`Order ${order.order_no} submitted to bestpay88 successfully`);
          } else if (order.payment_gateway.type === PaymentGatewayType.RUBIKPAY) {
            await this.rubikpayService.createWithdrawOrder({
              apiHost: order.payment_gateway.api_host,
              merchantCode: order.payment_gateway.merchant_code,
              apiKey: order.payment_gateway.api_key,
              secretKey: order.payment_gateway.api_secret,
              transactionCode: order.order_no,
              transactionAmount: order.pay_amount,
              payoutCode: order.payment_gateway.payout_code,
              userId: order.user_id.toString(),
              currencyCode: order.pay_currency,
              bankAccountNumber: order.bank_account.account_number,
              bankCode: order.bank_account.bank_code,
              bankName: order.bank_account.bank_name,
              accountName: order.bank_account.account_name,
              ifscCode: order.bank_account.ifsc_code,
              callbackUrl: `${this.apiConfigService.appConfig.apiUrl}/api/callback/withdraw`,
            });

            // Update order status to SUBMITTED after successful submission
            order.status = WithdrawOrderStatus.SUBMITTED;
            order.processed_at = moment().toDate();
            await this.withdrawOrderRepository.save(order);

            this.logger.log(`Order ${order.order_no} submitted to Rubikpay successfully`);
          } else {
            this.logger.warn(`Unsupported payment gateway type: ${order.payment_gateway.type}`);
          }
        } catch (error) {
          this.logger.error(`Failed to process withdraw order ${order.order_no}: ${error.message}`, error.stack);
          order.error_msg = error.message;
          order.processed_at = moment().toDate();
          await this.withdrawOrderRepository.save(order);
        }
      }

      this.logger.log('Withdraw order processing completed');
    } catch (error) {
      this.logger.error(`Failed to process withdraw orders: ${error.message}`, error.stack);
    }
  }

  /**
   * Check withdraw orders - query payment gateway for order status
   */
  async checkWithdrawOrders() {
    try {
      // Query all processing orders (orders that have been submitted)
      const orders = await this.withdrawOrderRepository.find({
        where: {
          status: WithdrawOrderStatus.SUBMITTED,
        },
        relations: ['payment_gateway'],
      });

      this.logger.log(`Found ${orders.length} processing orders to check`);

      for (const order of orders) {
        try {
          await this.checkWithdrawOrder(order.order_no);
        } catch (error) {
          this.logger.error(`Failed to check withdraw order ${order.order_no}: ${error.message}`, error.stack);
        }
      }

      this.logger.log('Withdraw order check completed');
    } catch (error) {
      this.logger.error(`Failed to check withdraw orders: ${error.message}`, error.stack);
    }
  }

  /**
   * Check single withdraw order - query payment gateway and handle result
   */
  async checkWithdrawOrder(orderNo: string) {
    // Query order with write lock to prevent concurrent processing
    const order = await this.withdrawOrderRepository.findOne({
      where: { order_no: orderNo },
      relations: ['payment_gateway'],
    });
    if (!order) {
      this.logger.warn(`Withdraw order ${orderNo} not found`);
      return;
    }

    // Query payment gateway to check actual status
    let paymentSuccess = false;
    let paymentFailed = false;
    let paymentOrderNo: string | null = null;
    let failureReason = '';

    switch (order.payment_gateway.type) {
      case PaymentGatewayType.BESTPAY88:
        const bestpayResult = await this.bestpayService.queryWithdrawOrder({
          apiHost: order.payment_gateway.api_host,
          orderNo: order.order_no,
          mchId: order.payment_gateway.merchant_code,
          apiKey: order.payment_gateway.api_key,
        });

        if (bestpayResult) {
          paymentSuccess = bestpayResult.status === 1;
          paymentFailed = bestpayResult.status === 2;
          paymentOrderNo = bestpayResult.orderId;
          failureReason = bestpayResult.msg;
        }
        break;

      case PaymentGatewayType.RUBIKPAY:
        const rubikpayResult = await this.rubikpayService.queryWithdrawOrder({
          apiHost: order.payment_gateway.api_host,
          merchantCode: order.payment_gateway.merchant_code,
          apiKey: order.payment_gateway.api_key,
          secretKey: order.payment_gateway.api_secret,
          transactionCode: order.order_no,
        });

        if (rubikpayResult) {
          paymentSuccess = this.rubikpayService.isTransactionSuccess(rubikpayResult.status);
          paymentFailed = this.rubikpayService.isTransactionFailed(rubikpayResult.status);
          paymentOrderNo = rubikpayResult.transaction_no;
          failureReason = rubikpayResult.note || '';
        }
        break;

      default:
        this.logger.warn(`Unsupported payment gateway type: ${order.payment_gateway.type}`);
        return;
    }

    await this.dataSource.transaction(async (manager) => {
      // Query order with write lock to prevent concurrent processing
      const order = await manager.findOne(WithdrawOrder, {
        where: { order_no: orderNo },
        lock: { mode: 'pessimistic_write' }
      });

      if (!order) {
        this.logger.warn(`Withdraw order ${orderNo} not found`);
        return;
      }

      // Skip if order is not in submitted status
      if (order.status !== WithdrawOrderStatus.SUBMITTED) {
        this.logger.log(`Withdraw order ${orderNo} is not in submitted status, skipping`);
        return;
      }

      // Process based on payment status
      if (paymentSuccess) {
        // Payment successful
        this.logger.log(`Withdraw order ${order.order_no} was successful`);

        // Update order status
        order.status = WithdrawOrderStatus.SUCCESS;
        order.processed_at = moment().toDate();
        order.out_order_no = paymentOrderNo;
        await manager.save(WithdrawOrder, order);

        // Release user's frozen chips and record log
        const wallet = await manager.findOne(UserWallet, {
          where: { user_id: order.user_id },
          lock: { mode: 'pessimistic_write' },
        });

        if (!wallet) {
          throw new Error(`Wallet not found for user ${order.user_id}`);
        }

        const withdrawAmountDec = new Decimal(order.amount);
        const balanceDec = new Decimal(wallet.balance);
        const frozenBalanceDec = new Decimal(wallet.frozen_balance);

        if (frozenBalanceDec.lessThan(withdrawAmountDec)) {
          this.logger.error(
            `Withdraw order ${order.order_no} frozen balance insufficient. frozen=${wallet.frozen_balance}, withdraw=${order.amount}`,
          );
          throw new Error('Frozen balance insufficient for withdraw');
        }

        const totalBefore = balanceDec.plus(frozenBalanceDec).toNumber();
        wallet.frozen_balance = frozenBalanceDec.minus(withdrawAmountDec).toNumber();
        await manager.save(UserWallet, wallet);

        const totalAfter = balanceDec.plus(wallet.frozen_balance).toNumber();

        const walletLog = new UserWalletLog();
        walletLog.user_id = order.user_id;
        walletLog.type = WalletLogType.WITHDRAW;
        walletLog.amount = withdrawAmountDec.negated().toNumber();
        walletLog.before = totalBefore;
        walletLog.after = totalAfter;
        walletLog.related_id = order.id;
        walletLog.related_type = 'withdraw_order';
        walletLog.description = `Withdraw order ${order.order_no}`;
        await manager.save(UserWalletLog, walletLog);

        this.logger.log(`Withdraw order ${order.order_no} processed successfully`);
      } else if (paymentFailed) {
        // Payment failed - just mark as failed, no refund
        this.logger.log(`Withdraw order ${order.order_no} failed: ${failureReason}`);

        // Update order status
        order.error_msg = failureReason;
        order.processed_at = moment().toDate();
        order.out_order_no = paymentOrderNo;
        await manager.save(WithdrawOrder, order);

        this.logger.log(`Withdraw order ${order.order_no} marked as failed`);
      }
    });
  }

  /**
   * Review withdraw order (admin action)
   * @param orderNo Order number
   * @param action 'pass' or 'cancelled'
   * @param remark Optional remark from admin
   */
  async reviewWithdrawOrder(orderNo: string, action: 'pass' | 'canceled', remark?: string) {
    await this.dataSource.transaction(async (manager) => {
      // Query order with write lock
      const order = await manager.findOne(WithdrawOrder, {
        where: { order_no: orderNo },
        lock: { mode: 'pessimistic_write' }
      });

      if (!order) {
        throw new APIException(this.i18n.t('common.errors.withdraw_order_not_found', {
          args: { orderNo }
        }));
      }

      if (action === 'pass') {
        // Approve order - change to processing status
        order.status = WithdrawOrderStatus.PROCESSING;
        order.remark = remark || null; // Set admin remark or clear previous remark
        await manager.save(WithdrawOrder, order);

        this.logger.log(`Withdraw order ${orderNo} approved and set to processing`);
      } else if (action === 'canceled') {
        // Cancel order - refund to user wallet
        order.status = WithdrawOrderStatus.CANCELED;
        order.processed_at = moment().toDate();
        order.remark = remark || 'Cancelled by admin';
        await manager.save(WithdrawOrder, order);

        // Refund frozen balance back to available balance
        const wallet = await manager.findOne(UserWallet, {
          where: { user_id: order.user_id },
          lock: { mode: 'pessimistic_write' }
        });

        if (!wallet) {
          throw new Error(`Wallet not found for user ${order.user_id}`);
        }

        const balanceBefore = Number(wallet.balance);
        const frozenBefore = Number(wallet.frozen_balance);
        wallet.balance = new Decimal(balanceBefore).add(order.amount).toNumber();
        wallet.frozen_balance = new Decimal(frozenBefore).sub(order.amount).toNumber();
        await manager.save(UserWallet, wallet);

        this.logger.log(`Withdraw order ${orderNo} cancelled and refunded`);
      }
    });
  }

  /**
   * Get all deposit orders (admin)
   */
  async getAllDepositOrders(page: number, limit: number, params: any) {
    const where: any = {};

    // Filter by order number
    if (!isEmptyValue(params.order_no)) {
      where.order_no = Like(`%${params.order_no}%`);
    }

    // Filter by user ID
    if (!isEmptyValue(params.user_id)) {
      where.user_id = params.user_id;
    }

    // Filter by status
    if (!isEmptyValue(params.status)) {
      where.status = params.status;
    }

    // Filter by payment gateway
    if (!isEmptyValue(params.payment_gateway_id)) {
      where.payment_gateway_id = params.payment_gateway_id;
    }

    // Filter by date range
    if (!isEmptyValue(params.start_date) && !isEmptyValue(params.end_date)) {
      where.created_at = Between(
        moment(params.start_date).startOf('day').toDate(),
        moment(params.end_date).endOf('day').toDate()
      );
    } else if (!isEmptyValue(params.start_date)) {
      where.created_at = MoreThan(moment(params.start_date).startOf('day').toDate());
    } else if (!isEmptyValue(params.end_date)) {
      where.created_at = LessThanOrEqual(moment(params.end_date).endOf('day').toDate());
    }

    const [list, total] = await this.depositOrderRepository.findAndCount({
      where,
      relations: ['user', 'payment_gateway'],
      skip: (page - 1) * limit,
      take: limit,
      order: { id: 'DESC' },
    });

    return {
      list,
      total,
      page,
      limit,
    };
  }

  /**
   * Update deposit order remark (admin)
   */
  async updateDepositOrderRemark(id: number, remark: string) {
    await this.depositOrderRepository.update(id, { remark });
    return { success: true };
  }

  /**
   * Get user basic info and wallet for admin manual topup
   */
  async getUserInfoForAdminTopup(params: { user_id?: number; username?: string; phone?: string }) {
    const { user_id, username, phone } = params;

    if (isEmptyValue(user_id) && isEmptyValue(username) && isEmptyValue(phone)) {
      throw new APIException(this.i18n.t('common.errors.at_least_one_search_parameter_required'));
    }

    const qb = this.userRepository
      .createQueryBuilder('user')
      .where('user.is_del = :isDel', { isDel: IsDel.NO });

    if (!isEmptyValue(user_id)) {
      qb.andWhere('user.id = :userId', { userId: Number(user_id) });
    } else if (!isEmptyValue(username)) {
      qb.andWhere('user.username = :username', { username: username.trim() });
    } else if (!isEmptyValue(phone)) {
      qb.andWhere('user.phone = :phone', { phone: phone.trim() });
    }

    const user = await qb.getOne();

    if (!user) {
      throw new APIException(this.i18n.t('common.errors.user_not_found'));
    }

    const wallet = await this.getUserWallet(user.id);

    return {
      user,
      wallet,
    };
  }

  /**
   * Admin manual topup handler
   */
  async adminManualTopup(
    admin: Admin,
    payload: { user_id: number; type: 'deposit' | 'increase' | 'deduct'; amount: number; remark?: string }
  ) {
    const { user_id, type } = payload;
    const amountDecimal = new Decimal(payload.amount || 0);

    if (amountDecimal.lte(0)) {
      throw new APIException(this.i18n.t('common.errors.amount_must_greater_than_zero'));
    }

    const normalizedAmount = amountDecimal.toDecimalPlaces(3, Decimal.ROUND_HALF_UP);
    const amountNumber = normalizedAmount.toNumber();

    if (!Number.isFinite(amountNumber) || amountNumber <= 0) {
      throw new APIException(this.i18n.t('common.errors.invalid_amount'));
    }

    const trimmedRemark = payload.remark ? payload.remark.trim() : null;

    const result = await this.dataSource.transaction(async (manager) => {
      const user = await manager.findOne(User, {
        where: { id: user_id, is_del: IsDel.NO },
        lock: { mode: 'pessimistic_read' },
      });

      if (!user) {
        throw new APIException(this.i18n.t('common.errors.user_not_found'));
      }

      const wallet = await manager.findOne(UserWallet, {
        where: { user_id: user_id },
        lock: { mode: 'pessimistic_write' },
      });
      const balanceBefore = new Decimal(wallet.balance);
      let balanceAfter = balanceBefore;

      let depositOrder: DepositOrder | null = null;
      let savedAdjustment: AdminWalletAdjustment | null = null;

      if (type === 'deposit') {
        const now = moment();
        const orderNo = `AD${moment().format('YYMMDD')}${Math.random().toString(36).substring(2, 9).toUpperCase()}`;
        const bankCode = "";

        const chipRate = await this.keyValueService.getValue(KvType.CHIP_RATE);

        depositOrder = manager.create(DepositOrder, {
          user_id,
          order_no: orderNo,
          amount: amountNumber,
          pay_amount: new Decimal(chipRate).mul(new Decimal(amountNumber)).toNumber(),
          pay_currency: Currency.USD,
          payment_gateway_id: null,
          bank_code: bankCode,
          status: DepositOrderStatus.SUCCESS,
          paid_at: now.toDate(),
          expired_at: null,
          pay_url: null,
          out_order_no: null,
          remark: this.composeAdminManualRemark('deposit', admin.username, trimmedRemark),
        });

        depositOrder = await manager.save(DepositOrder, depositOrder);

        balanceAfter = balanceBefore.add(amountNumber);
        wallet.balance = balanceAfter.toDecimalPlaces(3, Decimal.ROUND_HALF_UP).toNumber();
        await manager.save(UserWallet, wallet);

        const walletLog = await manager.save(
          UserWalletLog,
          manager.create(UserWalletLog, {
            user_id,
            type: WalletLogType.DEPOSIT,
            amount: amountNumber,
            before: balanceBefore.toDecimalPlaces(3, Decimal.ROUND_HALF_UP).toNumber(),
            after: wallet.balance,
            related_type: 'deposit_order',
            related_id: depositOrder.id,
            description: this.composeAdminManualRemark('deposit', admin.username, trimmedRemark),
          }),
        );

        savedAdjustment = await manager.save(
          AdminWalletAdjustment,
          manager.create(AdminWalletAdjustment, {
            user_id,
            admin_id: admin.id,
            type: AdminWalletAdjustmentType.DEPOSIT,
            amount: amountNumber,
            before_balance: balanceBefore.toDecimalPlaces(3, Decimal.ROUND_HALF_UP).toNumber(),
            after_balance: wallet.balance,
            wallet_log_id: walletLog.id,
            remark: trimmedRemark,
          }),
        );
      } else {
        const adjustmentType =
          type === 'increase'
            ? AdminWalletAdjustmentType.INCREASE
            : AdminWalletAdjustmentType.DEDUCT;

        if (adjustmentType === AdminWalletAdjustmentType.DEDUCT && balanceBefore.lt(amountNumber)) {
          throw new APIException(this.i18n.t('common.errors.insufficient_balance_for_deduction'));
        }

        balanceAfter =
          adjustmentType === AdminWalletAdjustmentType.INCREASE
            ? balanceBefore.add(amountNumber)
            : balanceBefore.sub(amountNumber);

        wallet.balance = balanceAfter.toDecimalPlaces(3, Decimal.ROUND_HALF_UP).toNumber();
        await manager.save(UserWallet, wallet);

        const walletLog = await manager.save(
          UserWalletLog,
          manager.create(UserWalletLog, {
            user_id,
            type:
              adjustmentType === AdminWalletAdjustmentType.INCREASE
                ? WalletLogType.BONUS
                : WalletLogType.PENALTY,
            amount: amountNumber,
            before: balanceBefore.toDecimalPlaces(3, Decimal.ROUND_HALF_UP).toNumber(),
            after: wallet.balance,
            related_type: 'admin_wallet_adjustment',
            description: this.composeAdminManualRemark(type, admin.username, trimmedRemark),
          }),
        );

        savedAdjustment = await manager.save(
          AdminWalletAdjustment,
          manager.create(AdminWalletAdjustment, {
            user_id,
            admin_id: admin.id,
            type: adjustmentType,
            amount: amountNumber,
            before_balance: balanceBefore.toDecimalPlaces(3, Decimal.ROUND_HALF_UP).toNumber(),
            after_balance: wallet.balance,
            wallet_log_id: walletLog.id,
            remark: trimmedRemark,
          }),
        );

        await manager.update(UserWalletLog, walletLog.id, {
          related_id: savedAdjustment.id,
        });
      }

      return {
        wallet,
        depositOrder,
        adjustment: savedAdjustment,
      };
    });

    const totalBalance = new Decimal(result.wallet.balance).add(result.wallet.frozen_balance || 0);

    return {
      wallet: {
        balance: result.wallet.balance,
        frozen_balance: result.wallet.frozen_balance,
        total_balance: totalBalance.toDecimalPlaces(3, Decimal.ROUND_HALF_UP).toNumber(),
      },
      deposit_order: result.depositOrder
        ? {
            id: result.depositOrder.id,
            order_no: result.depositOrder.order_no,
            amount: result.depositOrder.amount,
            remark: result.depositOrder.remark,
          }
        : undefined,
      adjustment: result.adjustment
        ? {
            id: result.adjustment.id,
            type: result.adjustment.type,
            amount: result.adjustment.amount,
            before_balance: result.adjustment.before_balance,
            after_balance: result.adjustment.after_balance,
            remark: result.adjustment.remark,
          }
        : undefined,
    };
  }

  /**
   * Get admin wallet adjustment logs
   */
  async getAdminWalletAdjustments(
    page: number,
    limit: number,
    params: {
      user_id?: number;
      admin_username?: string;
      type?: AdminWalletAdjustmentType | string;
      start_date?: string;
      end_date?: string;
    }
  ) {
    const qb = this.adminWalletAdjustmentRepository
      .createQueryBuilder('adjustment')
      .leftJoinAndSelect('adjustment.user', 'user')
      .leftJoinAndSelect('adjustment.admin', 'admin')
      .orderBy('adjustment.id', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    if (!isEmptyValue(params.user_id)) {
      qb.andWhere('adjustment.user_id = :userId', { userId: params.user_id });
    }

    if (!isEmptyValue(params.admin_username)) {
      qb.andWhere('admin.username LIKE :adminUsername', { adminUsername: `%${params.admin_username.trim()}%` });
    }

    if (!isEmptyValue(params.type)) {
      qb.andWhere('adjustment.type = :type', { type: params.type });
    }

    if (!isEmptyValue(params.start_date) && !isEmptyValue(params.end_date)) {
      qb.andWhere('adjustment.created_at BETWEEN :start AND :end', {
        start: moment(params.start_date).startOf('day').toDate(),
        end: moment(params.end_date).endOf('day').toDate(),
      });
    } else if (!isEmptyValue(params.start_date)) {
      qb.andWhere('adjustment.created_at >= :start', {
        start: moment(params.start_date).startOf('day').toDate(),
      });
    } else if (!isEmptyValue(params.end_date)) {
      qb.andWhere('adjustment.created_at <= :end', {
        end: moment(params.end_date).endOf('day').toDate(),
      });
    }

    const [list, total] = await qb.getManyAndCount();

    return {
      list,
      total,
      page,
      limit,
    };
  }

  private composeAdminManualRemark(
    type: 'deposit' | 'increase' | 'deduct',
    adminUsername: string,
    remark?: string | null
  ) {
    const actionText = type === 'deposit' ? 'deposit' : type;
    const base = `Manual ${actionText} by admin ${adminUsername}`;
    return remark ? `${base} - ${remark}` : base;
  }

  /**
   * Get all withdraw orders (admin)
   */
  async getAllWithdrawOrders(page: number, limit: number, params: any) {
    const where: any = { is_deleted: 0 };

    // Filter by order number
    if (!isEmptyValue(params.order_no)) {
      where.order_no = Like(`%${params.order_no}%`);
    }

    // Filter by user ID
    if (!isEmptyValue(params.user_id)) {
      where.user_id = params.user_id;
    }

    // Filter by status
    if (!isEmptyValue(params.status)) {
      where.status = params.status;
    }

    // Filter by payment gateway
    if (!isEmptyValue(params.payment_gateway_id)) {
      where.payment_gateway_id = params.payment_gateway_id;
    }

    // Filter by date range
    if (!isEmptyValue(params.start_date) && !isEmptyValue(params.end_date)) {
      where.created_at = Between(
        moment(params.start_date).startOf('day').toDate(),
        moment(params.end_date).endOf('day').toDate()
      );
    } else if (!isEmptyValue(params.start_date)) {
      where.created_at = MoreThan(moment(params.start_date).startOf('day').toDate());
    } else if (!isEmptyValue(params.end_date)) {
      where.created_at = LessThanOrEqual(moment(params.end_date).endOf('day').toDate());
    }

    const [list, total] = await this.withdrawOrderRepository.findAndCount({
      where,
      relations: ['bank_account', 'user', 'payment_gateway'],
      skip: (page - 1) * limit,
      take: limit,
      order: { id: 'DESC' }
    });

    return {
      list,
      total,
      page,
      limit,
    };
  }

  /**
   * Get user wallet list (admin)
   */
  async getUserWalletList(page: number, limit: number, params: any) {
    const qb = this.userWalletRepository
      .createQueryBuilder('wallet')
      .leftJoinAndSelect('wallet.user', 'user')
      .addSelect('wallet.balance + wallet.frozen_balance', 'total_balance')
      .orderBy('total_balance', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    if (!isEmptyValue(params['user_id'])) {
      qb.andWhere('wallet.user_id = :userId', { userId: params['user_id'] });
    }

    if (!isEmptyValue(params['username'])) {
      qb.andWhere('user.username LIKE :username', { username: `%${params['username']}%` });
    }

    if (!isEmptyValue(params['phone'])) {
      qb.andWhere('user.phone LIKE :phone', { phone: `%${params['phone']}%` });
    }

    const [list, total] = await qb.getManyAndCount();

    // Calculate total balance for each wallet
    const wallets = list.map(wallet => ({
      ...wallet,
      total_balance: new Decimal(wallet.balance || 0).plus(wallet.frozen_balance || 0).toFixed(3),
    }));

    return {
      list: wallets,
      total,
    };
  }

  /**
   * Get wallet statistics (admin)
   */
  async getWalletStatistics() {
    // Get total balance
    const totalResult = await this.userWalletRepository
      .createQueryBuilder('wallet')
      .select('SUM(wallet.balance)', 'total_balance')
      .addSelect('SUM(wallet.frozen_balance)', 'total_frozen')
      .getRawOne();

    const totalBalance = new Decimal(totalResult.total_balance || 0).add(totalResult.total_frozen || 0).toFixed(3);

    // Get top 10 whales total balance
    const top10 = await this.userWalletRepository
      .createQueryBuilder('wallet')
      .select('SUM(wallet.balance + wallet.frozen_balance)', 'whale_balance')
      .orderBy('wallet.balance + wallet.frozen_balance', 'DESC')
      .limit(10)
      .getRawOne();

    // Get top 50 whales total balance
    const top50 = await this.userWalletRepository
      .createQueryBuilder('wallet')
      .select('SUM(wallet.balance + wallet.frozen_balance)', 'whale_balance')
      .orderBy('wallet.balance + wallet.frozen_balance', 'DESC')
      .limit(50)
      .getRawOne();

    // Get top 100 whales total balance
    const top100 = await this.userWalletRepository
      .createQueryBuilder('wallet')
      .select('SUM(wallet.balance + wallet.frozen_balance)', 'whale_balance')
      .orderBy('wallet.balance + wallet.frozen_balance', 'DESC')
      .limit(100)
      .getRawOne();

    return {
      total_balance: totalBalance,
      whale_top10: new Decimal(top10.whale_balance || 0).toFixed(3),
      whale_top50: new Decimal(top50.whale_balance || 0).toFixed(3),
      whale_top100: new Decimal(top100.whale_balance || 0).toFixed(3),
    };
  }
}
