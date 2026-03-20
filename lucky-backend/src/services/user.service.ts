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
import {DepositOrder} from "../models/DepositOrder";
import {WithdrawOrder} from "../models/WithdrawOrder";
import {DepositOrderStatus} from "src/constants/DepositOrderStatus";
import {WithdrawOrderStatus} from "src/constants/WithdrawOrderStatus";
import {UserBet, BetStatus} from "../models/UserBet";
import {Table} from "../models/Table";
import {GameType} from "../models/GameType";
import {WalletLogType} from "../constants/WalletLogType";
import {
  PasswordChangeTrigger,
  UserPasswordChangeLog
} from "../models/UserPasswordChangeLog";
import {UserPasswordResetLog} from "../models/UserPasswordResetLog";
import { OtpService } from './otp.service';
import { I18nService } from "nestjs-i18n";
import { generateHash, validateHash } from "src/utils/hash";
import { predicate } from "src/utils/predicate";
import { MailService } from "src/services/mail.service";
import { Admin } from "src/models/Admin";
import { AdminLogService } from "./adminLog.service";
import Decimal from "decimal.js";
import { OtpMode } from "src/constants/OtpMode";

@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);

  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(KeyValue)
    private keyValueRepository: Repository<KeyValue>,
    private apiConfig: ApiConfigService,
    @InjectRepository(UserInvitationLog)
    private userInvitationLogRepository: Repository<UserInvitationLog>,
    @InjectRedis()
    private readonly redis: Redis,
    private readonly dataSource: DataSource,
    @InjectRepository(UserLoginLog)
    private userLoginLogRepository: Repository<UserLoginLog>,
    @InjectRepository(UserWallet)
    private userWalletRepository: Repository<UserWallet>,
    @InjectRepository(UserWalletLog)
    private userWalletLogRepository: Repository<UserWalletLog>,
    @InjectRepository(UserBet)
    private userBetRepository: Repository<UserBet>,
    @InjectRepository(DepositOrder)
    private depositOrderRepository: Repository<DepositOrder>,
    @InjectRepository(WithdrawOrder)
    private withdrawOrderRepository: Repository<WithdrawOrder>,
    @InjectRepository(UserPasswordChangeLog)
    private passwordChangeLogRepository: Repository<UserPasswordChangeLog>,
    @InjectRepository(UserPasswordResetLog)
    private passwordResetLogRepository: Repository<UserPasswordResetLog>,
    private readonly otpService: OtpService,
    private readonly mailService: MailService,
    private readonly i18n: I18nService,
    private readonly adminLogService: AdminLogService,
  ) {
  }

  async register(username: string, phone: string, country_code: string, realname: string, password: string, ip: string, referral: string) {
    // Check if username exists
    const existingUsername = await this.userRepository.findOne({
      where: { username }
    });

    if (existingUsername) {
      throw new APIException(this.i18n.t('common.auth.username_exists'));
    }

    // Check if phone exists
    const existingPhone = await this.userRepository.findOne({
      where: { phone }
    });

    if (existingPhone) {
      throw new APIException(this.i18n.t('common.auth.phone_exists'));
    }

    let user = new User();
    user.username = username;
    user.realname = realname;
    user.phone = phone;
    user.country_code = country_code;
    user.password = generateHash(password);
    user.ip = ip;
    user.last_login_at = moment().toDate();
    user.created_at = moment().toDate();
    user.updated_at = moment().toDate();
    user.invitation_code = await this.generateUniqueInvitationCode();
    if (referral) {
      const parent = await this.userRepository.findOne({where: {invitation_code: referral}});
      if (!parent) {
        throw new APIException(this.i18n.t('common.auth.referral_code_not_found'));
      }
      user.parent_id = parent.id;
    }

    await this.userRepository.manager.transaction(async (entityManager: EntityManager) => {
      user = await entityManager.save(User, user);

      // Create user wallet
      const userWallet = entityManager.create(UserWallet, {
        user_id: user.id,
        balance: 0,
        frozen_balance: 0,
        created_at: moment().toDate(),
        updated_at: moment().toDate(),
      });
      await entityManager.save(UserWallet, userWallet);

      if (user.parent_id) {
        const userInvitationLog = entityManager.create(UserInvitationLog, {
          user_id: user.parent_id,
          be_invite_user_id: user.id,
        });

        await entityManager.save(userInvitationLog);
      }
    });

    return user
  }

  async login(type: string, account: string, password: string | undefined, ip: string, userAgent: string | undefined, country_code: string, otp?: string) {
    // 限流检查 - 防止暴力破解
    await this.checkLoginRateLimit(account, ip);

    let where = {};
    let user: User | null = null;

    // 手机号登录 - 使用Firebase验证
    if (type === 'phone') {
      if (!otp) {
        throw new APIException(this.i18n.t("common.auth.otp_required"));
      }

      const sanitizedAccount = account.trim();
      const fullPhone = `${country_code}${sanitizedAccount}`;
      await this.otpService.verify(OtpMode.PHONE, fullPhone, otp);

      // 查找用户
      where = { phone: sanitizedAccount, country_code: country_code };
      user = await this.userRepository.findOne({ where });

      if (!user) {
        await this.recordFailedLoginAttempt(account, ip);
        throw new APIException(this.i18n.t("common.auth.user_not_found"));
      }

      // 检查用户是否被冻结
      if (user.is_active === 0) {
        await this.saveLoginLog(user.id, account, ip, userAgent, 'failed', 'Account frozen');
        throw new APIException(this.i18n.t('common.auth.account_frozen'));
      }

      // 更新登录信息
      user.ip = ip;
      user.last_login_at = moment().toDate();
      user.updated_at = moment().toDate();
      await this.userRepository.save(user);

      // 登录成功，清除失败记录
      await this.clearFailedLoginAttempts(account, ip);
      await this.saveLoginLog(user.id, account, ip, userAgent, 'success', null);

      return user;
    }

    // 用户名或邮箱登录 - 使用密码验证
    if (type === 'username') {
      where = { username: account };
    } else {
      where = { phone: account };
    }

    let loginStatus: 'success' | 'failed' = 'success';
    let failureReason: string | null = null;

    user = await this.userRepository.findOne({ where });

    if (!user) {
      loginStatus = 'failed';
      failureReason = 'User not found';
      await this.recordFailedLoginAttempt(account, ip);
    } else if (user.is_active === 0) {
      // 检查用户是否被冻结
      loginStatus = 'failed';
      failureReason = 'Account frozen';
      await this.saveLoginLog(user.id, account, ip, userAgent, loginStatus, failureReason);
      throw new APIException(this.i18n.t('common.auth.account_frozen'));
    } else if (await validateHash(password, user.password)) {
      user.ip = ip;
      user.last_login_at = moment().toDate();
      user.updated_at = moment().toDate();
      await this.userRepository.save(user);
      loginStatus = 'success';
      // 登录成功，清除失败记录
      await this.clearFailedLoginAttempts(account, ip);
    } else {
      loginStatus = 'failed';
      failureReason = 'Invalid password';
      await this.recordFailedLoginAttempt(account, ip);
    }

    // 记录登录日志
    await this.saveLoginLog(user?.id || null, account, ip, userAgent, loginStatus, failureReason);

    if (loginStatus === 'failed') {
      throw new APIException(this.i18n.t("common.auth.account_password_incorrect"));
    }

    return user;
  }

  /**
   * 检查登录限流
   * 防止暴力破解攻击
   */
  private async checkLoginRateLimit(account: string, ip: string): Promise<void> {
    const accountKey = `login_attempts:account:${account}`;
    const ipKey = `login_attempts:ip:${ip}`;

    const [accountAttempts, ipAttempts] = await Promise.all([
      this.redis.get(accountKey),
      this.redis.get(ipKey)
    ]);

    const accountCount = parseInt(accountAttempts || '0');
    const ipCount = parseInt(ipAttempts || '0');

    // 单个账户15分钟内最多尝试5次
    if (accountCount >= 5) {
      const ttl = await this.redis.ttl(accountKey);
      const waitMinutes = Math.ceil(ttl / 60);
      throw new APIException(
        this.i18n.t('common.auth.too_many_login_attempts', {
          args: { minutes: waitMinutes }
        })
      );
    }

    // 单个IP 15分钟内最多尝试20次
    if (ipCount >= 20) {
      const ttl = await this.redis.ttl(ipKey);
      const waitMinutes = Math.ceil(ttl / 60);
      throw new APIException(
        this.i18n.t('common.auth.too_many_login_attempts_ip', {
          args: { minutes: waitMinutes }
        })
      );
    }
  }

  /**
   * 记录失败的登录尝试
   */
  private async recordFailedLoginAttempt(account: string, ip: string): Promise<void> {
    const accountKey = `login_attempts:account:${account}`;
    const ipKey = `login_attempts:ip:${ip}`;
    const ttl = 900; // 15分钟

    await Promise.all([
      this.redis.incr(accountKey),
      this.redis.incr(ipKey)
    ]);

    await Promise.all([
      this.redis.expire(accountKey, ttl),
      this.redis.expire(ipKey, ttl)
    ]);
  }

  /**
   * 清除失败的登录尝试记录
   */
  private async clearFailedLoginAttempts(account: string, ip: string): Promise<void> {
    const accountKey = `login_attempts:account:${account}`;
    const ipKey = `login_attempts:ip:${ip}`;

    // Redis Cluster模式下，不同key可能在不同slot，需要串行执行
    await this.redis.del(accountKey);
    await this.redis.del(ipKey);
  }

  private async saveLoginLog(userId: number | null, account: string, ip: string, userAgent: string | undefined, status: 'success' | 'failed', failureReason: string | null) {
    const loginLog = new UserLoginLog();
    loginLog.user_id = userId;
    loginLog.account = account;
    loginLog.ip_address = ip;
    loginLog.user_agent = userAgent || null;
    loginLog.login_time = moment().toDate();
    loginLog.status = status;
    loginLog.failure_reason = failureReason;

    await this.userLoginLogRepository.save(loginLog);
  }

  async resetPassword(phone: string, country_code: string, newPassword: string, otp: string): Promise<User> {
    const sanitizedPhone = phone.trim();
    const fullPhone = `${country_code}${sanitizedPhone}`;
    await this.otpService.verify(OtpMode.PHONE, fullPhone, otp);

    // 验证用户是否存在
    const user = await this.userRepository.findOne({
      where: { phone: sanitizedPhone, country_code: country_code, is_del: IsDel.NO }
    });

    if (!user) {
      throw new APIException(this.i18n.t('common.auth.user_not_found'));
    }

    // 更新密码
    user.password = generateHash(newPassword);
    user.updated_at = moment().toDate();

    await this.userRepository.save(user);
    await this.recordPasswordResetLog({
      userId: user.id,
      triggeredBy: PasswordChangeTrigger.USER,
      remark: 'User reset login password via OTP',
    });

    return user;
  }

  async getUserById(id: number) {
    var user = await this.userRepository.findOne({
      where: {id: id, is_del: IsDel.NO}
    });
    return user;
  }

  async getUserList(page: number, limit: number, params: any) {
    var where = {is_del: IsDel.NO};

    if (!isEmptyValue(params['id'])) {
      where['id'] = params['id'];
    }

    if (!isEmptyValue(params['username'])) {
      where['username'] = Like(`%${params['username']}%`)
    }

    if (!isEmptyValue(params['phone'])) {
      where['phone'] = Like(`%${params['phone']}%`)
    }

    if (!isEmptyValue(params['realname'])) {
      where['realname'] = Like(`%${params['realname']}%`)
    }

    if (!isEmptyValue(params['nickname'])) {
      where['nickname'] = Like(`%${params['nickname']}%`)
    }

    if (!isEmptyValue(params['invitation_code'])) {
      where['invitation_code'] = Like(`%${params['invitation_code']}%`)
    }

    const query = this.userRepository
      .createQueryBuilder("user")
      .orderBy("user.id", "DESC")
      .where(where);

    const [list, total] = await query
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();
    return {
      list,
      total,
    };
  }

  async updateUserByAdmin(
    id: number,
    payload: { username?: string; realname?: string; phone?: string; country_code?: string; password?: string },
    admin: Admin,
    requestInfo: any,
    clientIp: string,
  ) {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      throw new APIException(this.i18n.t('common.auth.user_not_found'));
    }

    const updates: Partial<User> = {};
    let passwordChanged = false;

    if (payload.username !== undefined && payload.username !== null) {
      const username = payload.username.trim();
      if (username.length > 0 && username !== user.username) {
        const existing = await this.userRepository.findOne({
          where: {
            username,
            id: Not(id)
          }
        });
        if (existing) {
          throw new APIException(this.i18n.t('common.auth.account_exists'));
        }
        updates.username = username;
      }
    }

    if (payload.phone !== undefined && payload.phone !== null) {
      const phone = payload.phone.trim();
      if (phone.length > 0 && phone !== user.phone) {
        const existing = await this.userRepository.findOne({
          where: {
            phone,
            id: Not(id)
          }
        });
        if (existing) {
          throw new APIException(this.i18n.t('common.auth.account_exists'));
        }
        updates.phone = phone;
      }
    }

    if (payload.realname !== undefined && payload.realname !== null) {
      const realname = payload.realname.trim();
      if (realname !== user.realname) {
        updates.realname = realname;
      }
    }

    if (payload.country_code !== undefined && payload.country_code !== null) {
      const countryCode = payload.country_code.trim();
      if (countryCode.length > 0 && countryCode !== user.country_code) {
        updates.country_code = countryCode;
      }
    }

    if (payload.password && payload.password.trim().length > 0) {
      updates.password = generateHash(payload.password.trim());
      passwordChanged = true;
    }

    if (Object.keys(updates).length === 0) {
      return user;
    }

    updates.updated_at = moment().toDate();
    await this.userRepository.update({ id }, updates);

    if (passwordChanged) {
      await this.recordPasswordChangeLog({
        userId: id,
        triggeredBy: PasswordChangeTrigger.ADMIN,
        adminId: admin.id,
        ipAddress: clientIp,
        remark: 'Admin updated login password',
      });
    }

    await this.adminLogService.saveLog(admin, 'user_update', requestInfo, clientIp);

    return await this.userRepository.findOne({ where: { id } });
  }

  async updateUserStatusByAdmin(
    id: number,
    isActive: number,
    admin: Admin,
    requestInfo: any,
    clientIp: string,
  ) {
    const user = await this.userRepository.findOne({ where: { id } });
    if (!user) {
      throw new APIException(this.i18n.t('common.auth.user_not_found'));
    }

    if (user.is_active === isActive) {
      await this.adminLogService.saveLog(admin, 'user_update_status', requestInfo, clientIp);
      return user;
    }

    await this.userRepository.update(
      { id },
      {
        is_active: isActive,
        updated_at: moment().toDate(),
      },
    );

    await this.adminLogService.saveLog(
      admin,
      isActive === 1 ? 'user_unblock' : 'user_block',
      requestInfo,
      clientIp,
    );

    return await this.userRepository.findOne({ where: { id } });
  }

  private async recordPasswordChangeLog(params: {
    userId: number;
    triggeredBy: PasswordChangeTrigger;
    adminId?: number | null;
    ipAddress?: string | null;
    userAgent?: string | null;
    remark?: string | null;
  }) {
    const log = this.passwordChangeLogRepository.create({
      user_id: params.userId,
      triggered_by: params.triggeredBy,
      admin_id: params.adminId ?? null,
      ip_address: params.ipAddress ?? null,
      user_agent: params.userAgent ?? null,
      remark: params.remark ?? null,
    });

    await this.passwordChangeLogRepository.save(log);
  }

  private async recordPasswordResetLog(params: {
    userId: number;
    triggeredBy: PasswordChangeTrigger;
    adminId?: number | null;
    ipAddress?: string | null;
    userAgent?: string | null;
    remark?: string | null;
  }) {
    const log = this.passwordResetLogRepository.create({
      user_id: params.userId,
      triggered_by: params.triggeredBy,
      admin_id: params.adminId ?? null,
      ip_address: params.ipAddress ?? null,
      user_agent: params.userAgent ?? null,
      remark: params.remark ?? null,
    });

    await this.passwordResetLogRepository.save(log);
  }

  async getUserDetailOverview(userId: number) {
    const user = await this.userRepository.findOne({
      where: { id: userId, is_del: IsDel.NO },
      relations: ['parent'],
    });

    if (!user) {
      throw new APIException(this.i18n.t('common.auth.user_not_found'));
    }

    const wallet = await this.userWalletRepository.findOne({ where: { user_id: userId } });

    const depositSuccessRaw = await this.depositOrderRepository
      .createQueryBuilder('deposit')
      .select('COUNT(*)', 'count')
      .addSelect('COALESCE(SUM(deposit.amount), 0)', 'amount')
      .where('deposit.user_id = :userId', { userId })
      .andWhere('deposit.status = :status', { status: DepositOrderStatus.SUCCESS })
      .getRawOne();

    const withdrawSuccessRaw = await this.withdrawOrderRepository
      .createQueryBuilder('withdraw')
      .select('COUNT(*)', 'count')
      .addSelect('COALESCE(SUM(withdraw.amount), 0)', 'amount')
      .where('withdraw.user_id = :userId', { userId })
      .andWhere('withdraw.status = :status', { status: WithdrawOrderStatus.SUCCESS })
      .getRawOne();

    const outstandingDepositRaw = await this.depositOrderRepository
      .createQueryBuilder('deposit')
      .select('COUNT(*)', 'count')
      .addSelect('COALESCE(SUM(deposit.amount), 0)', 'amount')
      .where('deposit.user_id = :userId', { userId })
      .andWhere('deposit.status IN (:...statuses)', { statuses: [DepositOrderStatus.PENDING] })
      .getRawOne();

    const outstandingWithdrawRaw = await this.withdrawOrderRepository
      .createQueryBuilder('withdraw')
      .select('COUNT(*)', 'count')
      .addSelect('COALESCE(SUM(withdraw.amount), 0)', 'amount')
      .where('withdraw.user_id = :userId', { userId })
      .andWhere('withdraw.status NOT IN (:...statuses)', { statuses: [WithdrawOrderStatus.SUCCESS, WithdrawOrderStatus.CANCELED] })
      .getRawOne();

    const bonusRaw = await this.userWalletLogRepository
      .createQueryBuilder('log')
      .select('COALESCE(SUM(log.amount), 0)', 'amount')
      .where('log.user_id = :userId', { userId })
      .andWhere('log.type = :type', { type: WalletLogType.BONUS })
      .getRawOne();

    const penaltyRaw = await this.userWalletLogRepository
      .createQueryBuilder('log')
      .select('COALESCE(SUM(log.amount), 0)', 'amount')
      .where('log.user_id = :userId', { userId })
      .andWhere('log.type = :type', { type: WalletLogType.PENALTY })
      .getRawOne();

    const depositRecent = await this.depositOrderRepository
      .createQueryBuilder('deposit')
      .leftJoinAndSelect('deposit.payment_gateway', 'paymentGateway')
      .where('deposit.user_id = :userId', { userId })
      .orderBy('deposit.created_at', 'DESC')
      .limit(5)
      .getMany();

    const withdrawRecent = await this.withdrawOrderRepository
      .createQueryBuilder('withdraw')
      .leftJoinAndSelect('withdraw.payment_gateway', 'paymentGateway')
      .leftJoinAndSelect('withdraw.bank_account', 'bankAccount')
      .where('withdraw.user_id = :userId', { userId })
      .orderBy('withdraw.created_at', 'DESC')
      .limit(5)
      .getMany();

    const walletRecent = await this.userWalletLogRepository
      .createQueryBuilder('log')
      .where('log.user_id = :userId', { userId })
      .orderBy('log.id', 'DESC')
      .limit(5)
      .getMany();

    const betAggregate = await this.userBetRepository
      .createQueryBuilder('bet')
      .select('COUNT(*)', 'total_count')
      .addSelect('COALESCE(SUM(bet.bet_amount), 0)', 'total_bet_amount')
      .addSelect('COALESCE(SUM(bet.actual_win), 0)', 'total_win_amount')
      .addSelect('COALESCE(SUM(bet.actual_loss), 0)', 'total_loss_amount')
      .addSelect(`COALESCE(SUM(CASE WHEN bet.status = '${BetStatus.WIN}' THEN 1 ELSE 0 END), 0)`, 'win_count')
      .addSelect(`COALESCE(SUM(CASE WHEN bet.status = '${BetStatus.LOSE}' THEN 1 ELSE 0 END), 0)`, 'lose_count')
      .addSelect(`COALESCE(SUM(CASE WHEN bet.status = '${BetStatus.PENDING}' THEN 1 ELSE 0 END), 0)`, 'pending_count')
      .where('bet.user_id = :userId', { userId })
      .getRawOne();

    const maxBetRaw = await this.userBetRepository
      .createQueryBuilder('bet')
      .select('COALESCE(MAX(bet.bet_amount), 0)', 'max_bet')
      .where('bet.user_id = :userId', { userId })
      .getRawOne();

    const betByGameTypeRaw = await this.userBetRepository
      .createQueryBuilder('bet')
      .leftJoin('bet.table', 'table')
      .leftJoin('table.gameType', 'gameType')
      .select('table.game_type_code', 'game_type_code')
      .addSelect('gameType.name', 'game_type_name')
      .addSelect('COALESCE(SUM(bet.bet_amount), 0)', 'bet_amount')
      .addSelect('COALESCE(SUM(bet.actual_win), 0)', 'win_amount')
      .addSelect('COALESCE(SUM(bet.actual_loss), 0)', 'loss_amount')
      .where('bet.user_id = :userId', { userId })
      .groupBy('table.game_type_code')
      .addGroupBy('gameType.name')
      .getRawMany();

    const recentBets = await this.userBetRepository
      .createQueryBuilder('bet')
      .leftJoinAndSelect('bet.table', 'table')
      .leftJoinAndSelect('table.gameType', 'gameType')
      .where('bet.user_id = :userId', { userId })
      .orderBy('bet.bet_time', 'DESC')
      .limit(5)
      .getMany();

    const streakSource = await this.userBetRepository
      .createQueryBuilder('bet')
      .where('bet.user_id = :userId', { userId })
      .andWhere('bet.status IN (:...statuses)', { statuses: [BetStatus.WIN, BetStatus.LOSE] })
      .orderBy('bet.bet_time', 'DESC')
      .limit(20)
      .getMany();

    const recentLoginLogs = await this.userLoginLogRepository
      .createQueryBuilder('log')
      .where('log.user_id = :userId', { userId })
      .orderBy('log.login_time', 'DESC')
      .limit(5)
      .getMany();

    const passwordChanges = await this.passwordChangeLogRepository
      .createQueryBuilder('change')
      .leftJoinAndSelect('change.admin', 'admin')
      .where('change.user_id = :userId', { userId })
      .orderBy('change.id', 'DESC')
      .limit(5)
      .getMany();

    const passwordResets = await this.passwordResetLogRepository
      .createQueryBuilder('reset')
      .leftJoinAndSelect('reset.admin', 'admin')
      .where('reset.user_id = :userId', { userId })
      .orderBy('reset.id', 'DESC')
      .limit(5)
      .getMany();

    const failedLoginCount = await this.userLoginLogRepository.count({
      where: { user_id: userId, status: 'failed' },
    });

    const totalDepositAmount = Number(depositSuccessRaw?.amount || 0);
    const totalDepositCount = Number(depositSuccessRaw?.count || 0);

    const totalWithdrawAmount = Number(withdrawSuccessRaw?.amount || 0);
    const totalWithdrawCount = Number(withdrawSuccessRaw?.count || 0);

    const outstandingDeposits = {
      count: Number(outstandingDepositRaw?.count || 0),
      amount: Number(outstandingDepositRaw?.amount || 0),
    };

    const outstandingWithdraws = {
      count: Number(outstandingWithdrawRaw?.count || 0),
      amount: Number(outstandingWithdrawRaw?.amount || 0),
    };

    const bonusTotalDec = new Decimal(bonusRaw?.amount || 0);
    const penaltyTotalDec = new Decimal(penaltyRaw?.amount || 0).abs();
    const bonusTotal = bonusTotalDec.toNumber();
    const penaltyTotal = penaltyTotalDec.toNumber();
    const bonusBalance = bonusTotalDec.minus(penaltyTotalDec).toNumber();

    const totalBetAmountDec = new Decimal(betAggregate?.total_bet_amount || 0);
    const totalWinAmountDec = new Decimal(betAggregate?.total_win_amount || 0);
    const totalLossAmountDec = new Decimal(betAggregate?.total_loss_amount || 0);
    const totalBetAmount = totalBetAmountDec.toNumber();
    const totalWinAmount = totalWinAmountDec.toNumber();
    const totalLossAmount = totalLossAmountDec.toNumber();
    const totalBetCount = Number(betAggregate?.total_count || 0);
    const winCount = Number(betAggregate?.win_count || 0);
    const loseCount = Number(betAggregate?.lose_count || 0);
    const pendingCount = Number(betAggregate?.pending_count || 0);
    const settledCount = winCount + loseCount;
    const netPnL = totalWinAmountDec.minus(totalLossAmountDec).toNumber();
    const averageBet = totalBetCount > 0 ? totalBetAmountDec.div(totalBetCount).toNumber() : 0;
    const winRate = settledCount > 0 ? (winCount / settledCount) * 100 : 0;
    const maxBet = Number(maxBetRaw?.max_bet || 0);

    const betByGameType = betByGameTypeRaw.map(item => {
      const betAmountDec = new Decimal(item.bet_amount || 0);
      const winAmountDec = new Decimal(item.win_amount || 0);
      const lossAmountDec = new Decimal(item.loss_amount || 0);

      return {
        game_type_code: item.game_type_code,
        game_type_name: item.game_type_name || item.game_type_code || '-',
        bet_amount: betAmountDec.toNumber(),
        win_amount: winAmountDec.toNumber(),
        loss_amount: lossAmountDec.toNumber(),
        net_amount: winAmountDec.minus(lossAmountDec).toNumber(),
      };
    });

    let streak: { type: 'win' | 'lose'; length: number } | null = null;
    if (streakSource.length > 0) {
      const firstStatus = streakSource[0].status === BetStatus.WIN ? 'win' : 'lose';
      let length = 0;
      for (const bet of streakSource) {
        const status = bet.status === BetStatus.WIN ? 'win' : 'lose';
        if (status === firstStatus) {
          length += 1;
        } else {
          break;
        }
      }
      streak = { type: firstStatus as 'win' | 'lose', length };
    }

    const walletOverview = {
      balance: wallet ? Number(wallet.balance) : 0,
      frozen_balance: wallet ? Number(wallet.frozen_balance) : 0,
      total_deposit_amount: totalDepositAmount,
      total_deposit_count: totalDepositCount,
      total_withdraw_amount: totalWithdrawAmount,
      total_withdraw_count: totalWithdrawCount,
      outstanding_deposit: outstandingDeposits,
      outstanding_withdraw: outstandingWithdraws,
      bonus_total: bonusTotal,
      penalty_total: penaltyTotal,
    };

    const bettingSummary = {
      total_bet_count: totalBetCount,
      total_bet_amount: totalBetAmount,
      total_win_amount: totalWinAmount,
      total_loss_amount: totalLossAmount,
      net_pnl: netPnL,
      average_bet: averageBet,
      win_rate: winRate,
      max_bet: maxBet,
      win_count: winCount,
      lose_count: loseCount,
      pending_count: pendingCount,
      settled_count: settledCount,
    };

    const recentBetEntries = recentBets.map(bet => ({
      id: bet.id,
      table_name: bet.table ? bet.table.name : '-',
      game_type_code: bet.table ? bet.table.game_type_code : null,
      game_type_name: bet.table && bet.table.gameType ? bet.table.gameType.name : null,
      bet_amount: Number(bet.bet_amount),
      actual_win: Number(bet.actual_win),
      actual_loss: Number(bet.actual_loss),
      status: bet.status,
      bet_time: bet.bet_time,
      settle_time: bet.settle_time,
      odds: Number(bet.odds),
    }));

    const recentWalletEntries = walletRecent.map(log => ({
      id: log.id,
      type: log.type,
      amount: Number(log.amount),
      before: Number(log.before),
      after: Number(log.after),
      related_id: log.related_id,
      related_type: log.related_type,
      description: log.description,
      created_at: log.created_at,
    }));

    const recentDepositEntries = depositRecent.map(order => ({
      id: order.id,
      order_no: order.order_no,
      amount: Number(order.amount),
      status: order.status,
      created_at: order.created_at,
      payment_gateway: order.payment_gateway ? order.payment_gateway.name : null,
    }));

    const recentWithdrawEntries = withdrawRecent.map(order => ({
      id: order.id,
      order_no: order.order_no,
      amount: Number(order.amount),
      status: order.status,
      created_at: order.created_at,
      payment_gateway: order.payment_gateway ? order.payment_gateway.name : null,
      bank_account: order.bank_account ? order.bank_account.bank_name : null,
    }));

    const recentLoginEntries = recentLoginLogs.map(log => ({
      id: log.id,
      ip_address: log.ip_address,
      user_agent: log.user_agent,
      status: log.status,
      login_time: log.login_time,
    }));

    const passwordChangeEntries = passwordChanges.map(log => ({
      id: log.id,
      triggered_by: log.triggered_by,
      admin_id: log.admin_id,
      admin_username: log.admin ? log.admin.username : null,
      ip_address: log.ip_address,
      user_agent: log.user_agent,
      remark: log.remark,
      created_at: log.created_at,
    }));

    const passwordResetEntries = passwordResets.map(log => ({
      id: log.id,
      triggered_by: log.triggered_by,
      admin_id: log.admin_id,
      admin_username: log.admin ? log.admin.username : null,
      ip_address: log.ip_address,
      user_agent: log.user_agent,
      remark: log.remark,
      created_at: log.created_at,
    }));

    const lastLoginLog = recentLoginLogs.length > 0 ? recentLoginLogs[0] : null;

    const accountAgeDays = user.created_at
      ? Math.max(moment().diff(moment(user.created_at), 'days'), 0)
      : 0;

    const profile = {
      id: user.id,
      username: user.username,
      realname: user.realname,
      nickname: user.nickname,
      email: user.email,
      phone: user.phone,
      country_code: user.country_code,
      avatar: user.avatar,
      status: user.is_active === 1 ? 'active' : 'restricted',
      invitation_code: user.invitation_code,
      created_at: user.created_at,
      updated_at: user.updated_at,
      last_login_at: user.last_login_at,
      last_known_ip: user.ip,
      country: user.country,
      city: user.city,
      account_age_days: accountAgeDays,
      parent: user.parent
        ? {
            id: user.parent.id,
            username: user.parent.username,
          }
        : null,
      last_login: lastLoginLog
        ? {
            ip_address: lastLoginLog.ip_address,
            user_agent: lastLoginLog.user_agent,
            status: lastLoginLog.status,
            login_time: lastLoginLog.login_time,
          }
        : null,
    };

    const security = {
      failed_login_count: failedLoginCount,
      recent_login_logs: recentLoginEntries,
      password_changes: passwordChangeEntries,
      password_resets: passwordResetEntries,
      last_password_change: passwordChangeEntries[0] || null,
      last_password_reset: passwordResetEntries[0] || null,
    };

    const transactions = {
      recent_wallet_logs: recentWalletEntries,
      recent_deposits: recentDepositEntries,
      recent_withdraws: recentWithdrawEntries,
    };

    const actionShortcuts = [
      {
        code: 'changePassword',
        label: 'Change Login Password',
        requiresConfirmation: true,
      },
      {
        code: 'adjustBalance',
        label: 'Adjust Balance',
        requiresConfirmation: true,
      },
      {
        code: user.is_active === 1 ? 'freezeAccount' : 'unfreezeAccount',
        label: user.is_active === 1 ? 'Freeze Account' : 'Unfreeze Account',
        requiresConfirmation: true,
      },
      {
        code: 'sendNotification',
        label: 'Send Notification',
        requiresConfirmation: false,
      },
    ];

    return {
      profile,
      wallet: walletOverview,
      betting: {
        summary: bettingSummary,
        by_game_type: betByGameType,
        recent_bets: recentBetEntries,
        streak,
      },
      security,
      transactions,
      actions: actionShortcuts,
    };
  }

  generateRandomString(length: number, chars = 'ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789'): string {
    const charsLength = chars.length;
    const bytes = randomBytes(length);
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars[bytes[i] % charsLength];
    }
    return result;
  }

  async generateUniqueInvitationCode(length = 6, maxRetry = 5): Promise<string> {
    for (let attempt = 1; attempt <= maxRetry; attempt++) {
      const code = this.generateRandomString(length);

      const existing = await this.userRepository.findOne({where: {invitation_code: code}});
      if (!existing) {
        return code;
      }
    }
    throw new APIException('Failed to generate invitation code');
  }

  async getUserInvitationLogList(page: number, limit: number, params: any) {
    var where = {};

    if (!isEmptyValue(params['user_id'])) {
      where['user_id'] = params['user_id'];
    }

    if (!isEmptyValue(params['invitation_code'])) {
      where['invitation_code'] = Like(`%${params['invitation_code']}%`)
    }


    const data = await this.userInvitationLogRepository.findAndCount({
      where: where,
      skip: (page - 1) * limit,
      take: limit,
      order: {id: "DESC"},
      relations: ['be_invite_user'],
      select: {
        id: true,
        created_at: true,
        be_invite_user: {
          nickname: true,
          avatar: true,
        },
      },
    });
    return {
      data: data[0],
      total: data[1],
    };
  }

  // 获取用户邀请列表
  async getUserInvitationLogListBackend(page: number, limit: number, params: any) {
    const qb = this.userInvitationLogRepository
      .createQueryBuilder('log')
      .leftJoinAndSelect('log.inviter_user', 'inviter_user')
      .leftJoinAndSelect('log.be_invite_user', 'be_invite_user')
      .orderBy('log.id', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    // 筛选条件

    if (!isEmptyValue(params['inviter_id'])) {
      qb.andWhere('log.user_id = :inviterId', {inviterId: params['inviter_id']});
    }

    if (!isEmptyValue(params['inviter_address'])) {
      qb.andWhere('inviter_user.address LIKE :inviterAddress', {inviterAddress: `%${params['inviter_address']}%`});
    }

    if (!isEmptyValue(params['inviter_nickname'])) {
      qb.andWhere('inviter_user.nickname LIKE :inviterNickname', {inviterNickname: `%${params['inviter_nickname']}%`});
    }

    if (!isEmptyValue(params['be_inviter_id'])) {
      qb.andWhere('log.be_invite_user_id = :beInviterId', {beInviterId: params['be_inviter_id']});
    }

    if (!isEmptyValue(params['be_inviter_address'])) {
      qb.andWhere('be_invite_user.address LIKE :beInviterAddress', {beInviterAddress: `%${params['be_inviter_address']}%`});
    }

    if (!isEmptyValue(params['be_inviter_nickname'])) {
      qb.andWhere('be_invite_user.nickname LIKE :beInviterNickname', {beInviterNickname: `%${params['be_inviter_nickname']}%`});
    }

    const [list, total] = await qb.getManyAndCount();

    return {
      list,
      total,
    };
  }

  async infoStoreById(id: number, nickname: string, avatar: string) {
    await this.userRepository.update({
      id: id,
    }, {
      nickname,
      avatar
    });
    return true;
  }

  async changeLoginPassword(userId: number, oldPassword: string, newPassword: string): Promise<boolean> {
    const user = await this.userRepository.findOne({
      where: { id: userId, is_del: IsDel.NO }
    });

    if (!user) {
      throw new APIException(this.i18n.t('common.auth.user_not_found'));
    }

    if (!await validateHash(oldPassword, user.password)) {
      throw new APIException(this.i18n.t('common.auth.old_password_incorrect'));
    }

    user.password = generateHash(newPassword);
    user.updated_at = moment().toDate();

    await this.userRepository.save(user);
    await this.recordPasswordChangeLog({
      userId,
      triggeredBy: PasswordChangeTrigger.USER,
      remark: 'User updated login password',
    });

    return true;
  }

  async getUserBetHistory(
    userId: number,
    page: number,
    limit: number,
    filters: { status?: BetStatus | string; game_type_code?: string; start_date?: string; end_date?: string } = {}
  ): Promise<{ list: UserBet[]; total: number }> {
    const qb = this.userBetRepository
      .createQueryBuilder('bet')
      .leftJoinAndSelect('bet.table', 'table')
      .leftJoinAndSelect('table.gameType', 'gameType')
      .where('bet.user_id = :userId', { userId })
      .orderBy('bet.bet_time', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    if (filters.status) {
      qb.andWhere('bet.status = :status', { status: filters.status });
    }

    if (filters.game_type_code) {
      qb.andWhere('table.game_type_code = :gameTypeCode', { gameTypeCode: filters.game_type_code });
    }

    if (filters.start_date) {
      const start = moment(filters.start_date).startOf('day');
      if (start.isValid()) {
        qb.andWhere('bet.bet_time >= :startDate', { startDate: start.toDate() });
      }
    }

    if (filters.end_date) {
      const end = moment(filters.end_date).endOf('day');
      if (end.isValid()) {
        qb.andWhere('bet.bet_time <= :endDate', { endDate: end.toDate() });
      }
    }

    const [list, total] = await qb.getManyAndCount();

    return {
      list,
      total,
    };
  }

  async changeTransactionPassword(userId: number, oldPassword: string, newPassword: string): Promise<boolean> {
    const user = await this.userRepository.findOne({
      where: { id: userId, is_del: IsDel.NO }
    });

    if (!user) {
      throw new APIException(this.i18n.t('common.auth.user_not_found'));
    }

    // If transaction password exists, validate old password
    if (user.transaction_password) {
      if (!await validateHash(oldPassword, user.transaction_password)) {
        throw new APIException(this.i18n.t('common.auth.old_password_incorrect'));
      }
    }

    user.transaction_password = generateHash(newPassword);
    user.updated_at = moment().toDate();

    await this.userRepository.save(user);
    await this.recordPasswordChangeLog({
      userId,
      triggeredBy: PasswordChangeTrigger.USER,
      remark: 'User updated transaction password',
    });

    return true;
  }

  async hasTransactionPassword(userId: number) {
    const user = await this.userRepository.findOne({
      where: { id: userId, is_del: IsDel.NO },
      select: ['id', 'transaction_password']
    });

    if (!user) {
      throw new APIException(this.i18n.t('common.auth.user_not_found'));
    }

    return user.transaction_password
  }

  async getLoginLogList(page: number, limit: number, params: any) {
    const qb = this.userLoginLogRepository
      .createQueryBuilder('log')
      .leftJoinAndSelect('log.user', 'user')
      .orderBy('log.id', 'DESC')
      .skip((page - 1) * limit)
      .take(limit);

    if (!isEmptyValue(params['user_id'])) {
      qb.andWhere('log.user_id = :userId', { userId: params['user_id'] });
    }

    if (!isEmptyValue(params['account'])) {
      qb.andWhere('log.account LIKE :account', { account: `%${params['account']}%` });
    }

    if (!isEmptyValue(params['status'])) {
      qb.andWhere('log.status = :status', { status: params['status'] });
    }

    if (!isEmptyValue(params['ip_address'])) {
      qb.andWhere('log.ip_address LIKE :ipAddress', { ipAddress: `%${params['ip_address']}%` });
    }

    const [list, total] = await qb.getManyAndCount();

    return {
      list,
      total,
    };
  }
}
