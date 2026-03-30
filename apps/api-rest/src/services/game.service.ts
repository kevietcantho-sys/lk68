import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource, In, MoreThan, MoreThanOrEqual, LessThan, EntityManager } from 'typeorm';
import { InjectRedis } from '@liaoliaots/nestjs-redis';
import Redis from 'ioredis';
import Decimal from 'decimal.js';
import moment from 'moment';
import pLimit from 'p-limit';
import { I18nService } from 'nestjs-i18n';
import { PubSubService } from '../pubsub/pubsub.service';
import { QueueService } from '../queue/queue.service';
import { RedisLockService } from './redis-lock.service';

import { GameRound } from '../models/GameRound';
import { Table } from '../models/Table';
import { GameType } from '../models/GameType';
import { BetOption } from '../models/BetOption';
import { UserBet, BetStatus } from '../models/UserBet';
import { CockfightResult, CockfightWinner } from '../models/CockfightResult';
import { SicboResult } from '../models/SicboResult';
import { RoundBetOption } from '../models/RoundBetOption';
import { TableBetOption } from '../models/TableBetOption';
import { UserWallet } from '../models/UserWallet';
import { UserWalletLog } from '../models/UserWalletLog';
import { GameTypeCode } from 'src/constants/GameTypeCode';
import { KeyValueService } from './keyValue.service';
import { KvType } from 'src/constants/KvType';
import { WalletLogType } from 'src/constants/WalletLogType';
import { ApiConfigService } from 'src/shared/api-config.service';
import { APIException } from 'src/exceptions';
import { GameRoundStatus } from 'src/constants/GameRoundStatus';
import { sleep } from 'src/utils/sleep';

// 创建游戏回合DTO
export interface CreateGameRoundDto {
  tableId: number;
  hostId?: number;
  dealerId?: number;
  gameTypeCode: string;
}

// 下注DTO
export interface PlaceBetDto {
  roundId: number;
  betOptionId: number;
  betAmount: number;
  odds: number;
}

// 斗鸡结果DTO
export interface CockfightResultDto {
  roundId: number;
  winner: CockfightWinner;
}

// 骰宝结果DTO
export interface SicboResultDto {
  roundId: number;
  dice1: number;
  dice2: number;
  dice3: number;
}

interface RefundBetInfo {
  betId: number;
  roundId: number;
  refundAmount: number;
}

interface RefundUserBetsResult {
  userId: number;
  balance: number;
  refunds: RefundBetInfo[];
}

interface RoundResultCache {
  cockfightResult?: CockfightResult | null;
  sicboResult?: SicboResult | null;
}

interface CockfightAutoAdjustState {
  diff: number;
  score: number;
}

interface CockfightAutoAdjustConfig {
  meronOptionId: number;
  walaOptionId: number;
  triggerDiff: number;
  meronBaseOdds: number;
  walaBaseOdds: number;
}

@Injectable()
export class GameService {
  private readonly tablePubsubKey = 'websocket:table';
  private readonly logger = new Logger(GameService.name);

  constructor(
    @InjectRepository(GameRound)
    private gameRoundRepository: Repository<GameRound>,
    @InjectRepository(Table)
    private tableRepository: Repository<Table>,
    @InjectRepository(TableBetOption)
    private tableBetOptionRepository: Repository<TableBetOption>,
    @InjectRepository(GameType)
    private gameTypeRepository: Repository<GameType>,
    @InjectRepository(BetOption)
    private betOptionRepository: Repository<BetOption>,
    @InjectRepository(RoundBetOption)
    private roundBetOptionRepository: Repository<RoundBetOption>,
    @InjectRepository(UserBet)
    private userBetRepository: Repository<UserBet>,
    @InjectRepository(CockfightResult)
    private cockfightResultRepository: Repository<CockfightResult>,
    @InjectRepository(SicboResult)
    private sicboResultRepository: Repository<SicboResult>,
    @InjectRepository(UserWallet)
    private userWalletRepository: Repository<UserWallet>,
    @InjectRepository(UserWalletLog)
    private userWalletLogRepository: Repository<UserWalletLog>,
    private readonly dataSource: DataSource,
    private readonly keyValueService: KeyValueService,
    private readonly configService: ApiConfigService,
    @InjectRedis()
    private readonly redis: Redis,
    private readonly i18n: I18nService,
    private readonly pubsub: PubSubService,
    private readonly queueService: QueueService,
    private readonly redisLockService: RedisLockService,
  ) {}

  /**
   * 创建新游戏回合
   */
  async createGameRound(createData: CreateGameRoundDto): Promise<GameRound> {
    return this.dataSource.transaction(async (manager) => {
      // 检查桌子是否存在且启用
      const table = await manager.findOne(Table, {
        where: { id: createData.tableId, status: 1 },
        relations: ['gameType', 'betOptions']
      });

      if (!table) {
        throw new APIException(this.i18n.t('common.errors.table_not_found_or_disabled'));
      }

      // 检查是否有正在进行的回合
      const activeRound = await manager.findOne(GameRound, {
        where: {
          table_id: createData.tableId,
          status: In([GameRoundStatus.WAITING, GameRoundStatus.BETTING, GameRoundStatus.RUNNING])
        }
      });

      if (activeRound) {
        throw new APIException(this.i18n.t('common.errors.round_already_in_progress'));
      }

      // 生成回合号
      const roundNumber = await this.generateRoundNumber(table.game_type_code, createData.tableId);

      const gameRound = new GameRound();
      gameRound.round_number = roundNumber;
      gameRound.table_id = createData.tableId;
      gameRound.host_id = createData.hostId;
      gameRound.dealer_id = createData.dealerId;
      gameRound.game_type_code = createData.gameTypeCode;
      gameRound.status = GameRoundStatus.WAITING;

      const savedRound = await manager.save(GameRound, gameRound);

      if (gameRound.game_type_code === GameTypeCode.COCKFIGHT) {
        // 自动创建该回合的投注选项（复制 table_bet_options 的赔率）
        const tableBetOptions = await manager.find(TableBetOption, {
          where: { table_id: createData.tableId },
        });

        if (tableBetOptions.length === 0) {
          throw new APIException(this.i18n.t('common.errors.table_bet_options_missing'));
        }

        const roundBetOptions = tableBetOptions.map(opt => {
          const rbo = new RoundBetOption();
          rbo.round_id = savedRound.id;
          rbo.bet_option_id = opt.bet_option_id;
          rbo.odds = Number(opt.odds);
          return rbo;
        });

        await manager.save(RoundBetOption, roundBetOptions);

        this.logger.log(`为回合 ${savedRound.id} 创建了 ${roundBetOptions.length} 个投注选项`);
      }

      this.logger.log(`为桌子 ${createData.tableId} 创建新游戏回合: ${roundNumber}`);

      // Sicbo: auto-start betting on round creation
      if (createData.gameTypeCode === GameTypeCode.SICBO) {
        savedRound.status = GameRoundStatus.BETTING;
        await manager.save(GameRound, savedRound);
        this.logger.log(`Sicbo round ${savedRound.id} auto-started betting`);
      }

      return savedRound;
    });
  }

  /**
   * 开始下注阶段（开盘）
   */
  async startBetting(roundId: number, bettingDurationSeconds: number = 60): Promise<GameRound> {
    return this.dataSource.transaction(async (manager) => {
      const round = await manager.findOne(GameRound, {
        where: { id: roundId, status: GameRoundStatus.WAITING },
        lock: { mode: 'pessimistic_write' }
      });

      if (!round) {
        throw new APIException(this.i18n.t('common.errors.round_not_found_or_not_waiting'));
      }

      const now = new Date();
      const betEndTime = new Date(now.getTime() + bettingDurationSeconds * 1000);

      round.status = GameRoundStatus.BETTING;
      round.is_paused = 0;
      round.bet_start_time = now;
      round.bet_end_time = betEndTime;

      const savedRound = await manager.save(GameRound, round);

      // 缓存下注截止时间
      await this.redis.set(
        `betting_end:${roundId}`,
        betEndTime.getTime().toString(),
        'EX',
        bettingDurationSeconds + 10
      );

      this.logger.log(`回合 ${roundId} 开始下注，截止时间: ${betEndTime}`);
      return savedRound;
    });
  }

  /**
   * 停止下注（封盘）
   */
  async stopBetting(roundId: number): Promise<GameRound> {
    return this.dataSource.transaction(async (manager) => {
      const round = await manager.findOne(GameRound, {
        where: { id: roundId, status: GameRoundStatus.BETTING },
        lock: { mode: 'pessimistic_write' }
      });

      if (!round) {
        throw new APIException(this.i18n.t('common.errors.round_not_found_or_not_betting'));
      }

      round.status = GameRoundStatus.RUNNING;
      round.is_paused = 0;
      round.game_start_time = new Date();

      const savedRound = await manager.save(GameRound, round);

      // 删除下注缓存
      await this.redis.del(`betting_end:${roundId}`);

      this.logger.log(`回合 ${roundId} 停止下注`);
      return savedRound;
    });
  }

  async pauseRound(roundId: number): Promise<GameRound> {
    return this.dataSource.transaction(async (manager) => {
      const round = await manager.findOne(GameRound, {
        where: { id: roundId },
        lock: { mode: 'pessimistic_write' }
      });

      if (!round) {
        throw new APIException(this.i18n.t('common.errors.round_not_found'));
      }

      if (round.game_type_code !== GameTypeCode.COCKFIGHT) {
        throw new APIException(this.i18n.t('common.errors.round_only_cockfight_can_pause'));
      }

      if (round.status !== GameRoundStatus.BETTING) {
        throw new APIException(this.i18n.t('common.errors.round_not_betting_cannot_pause'));
      }

      if (round.is_paused === 1) {
        throw new APIException(this.i18n.t('common.errors.round_already_paused'));
      }

      round.is_paused = 1;
      const savedRound = await manager.save(GameRound, round);
      this.logger.log(`回合 ${roundId} 下注已暂停`);
      return savedRound;
    });
  }

  async resumeRound(roundId: number): Promise<GameRound> {
    return this.dataSource.transaction(async (manager) => {
      const round = await manager.findOne(GameRound, {
        where: { id: roundId },
        lock: { mode: 'pessimistic_write' }
      });

      if (!round) {
        throw new APIException(this.i18n.t('common.errors.round_not_found'));
      }

      if (round.game_type_code !== GameTypeCode.COCKFIGHT) {
        throw new APIException(this.i18n.t('common.errors.round_only_cockfight_can_pause'));
      }

      if (round.status !== GameRoundStatus.BETTING) {
        throw new APIException(this.i18n.t('common.errors.round_not_betting_cannot_pause'));
      }

      if (round.is_paused === 0) {
        throw new APIException(this.i18n.t('common.errors.round_not_paused'));
      }

      round.is_paused = 0;
      const savedRound = await manager.save(GameRound, round);
      this.logger.log(`回合 ${roundId} 下注已恢复`);
      return savedRound;
    });
  }

  /**
   * 用户下注（批量）
   *
   * 业务逻辑：
   * - 斗鸡类（cockfight）：同一用户在同一回合对同一选项多次下注会合并金额
   * - 骰宝类（sicbo）：每次下注都分开记录，不合并
   *
   * 细节完善：
   * 1. 合并下注时保留原始 bet_time（首次下注时间）
   * 2. 合并下注时检查合并后总额是否超过桌子最大限额
   * 3. 合并下注时更新 updated_at 时间戳
   * 4. 余额变动日志精确记录是新建还是合并下注
   */
  async placeBet(userId: number, betData: PlaceBetDto[], lang?: string): Promise<UserBet[]> {
    const i18nLang = lang || 'en-US';

    // 验证下注数据不为空
    if (!betData || betData.length === 0) {
      throw new APIException(this.i18n.t('common.errors.bet_data_empty', { lang: i18nLang }));
    }

    // 验证所有下注都在同一回合
    const roundId = betData[0].roundId;
    const allSameRound = betData.every(bet => bet.roundId === roundId);
    if (!allSameRound) {
      throw new APIException(this.i18n.t('common.errors.all_bets_must_be_same_round', { lang: i18nLang }));
    }

    // 检查回合状态
    const round = await this.gameRoundRepository.findOne({
      where: { id: roundId, status: GameRoundStatus.BETTING }
    });

    if (!round) {
      throw new APIException(this.i18n.t('common.errors.round_not_found_or_betting_closed', { lang: i18nLang }));
    }

    if (round.game_type_code === GameTypeCode.COCKFIGHT && round.is_paused === 1) {
      throw new APIException(this.i18n.t('common.errors.betting_paused', { lang: i18nLang }));
    }

    // 检查下注截止时间
    if (round.bet_end_time) {
      const now = new Date();
      if (now >= round.bet_end_time) {
        throw new APIException(this.i18n.t('common.errors.betting_time_expired', { lang: i18nLang }));
      }
    }

    // 检查桌子限额
    const table = await this.tableRepository.findOne({
      where: { id: round.table_id }
    });

    // 获取用户现有下注
    const existingBets = await this.userBetRepository.find({
      where: {
        user_id: userId,
        round_id: roundId,
        status: BetStatus.PENDING
      },
      relations: ['betOption']
    });

    // 批量查询所有投注选项
    const betOptionIds = betData.map(bet => bet.betOptionId);
    const betOptions = await this.betOptionRepository.find({
      where: { id: In(betOptionIds), status: 1 }
    });

    // 创建 betOption Map
    const betOptionMap = new Map<number, BetOption>();
    betOptions.forEach(opt => {
      betOptionMap.set(opt.id, opt);
    });

    // 批量查询该回合的所有投注选项赔率
    const roundBetOptions = await this.roundBetOptionRepository.find({
      where: { round_id: roundId, bet_option_id: In(betOptionIds) }
    });

    // 创建 roundBetOption Map
    const roundBetOptionMap = new Map<number, RoundBetOption>();
    roundBetOptions.forEach(rbo => {
      roundBetOptionMap.set(rbo.bet_option_id, rbo);
    });

    // 预先获取所有需要的投注选项和赔率
    const betOptionsMap = new Map<number, { betOption: BetOption; odds: number }>();
    let totalBetAmountDec = existingBets.reduce(
      (sum, bet) => sum.plus(new Decimal(bet.bet_amount)),
      new Decimal(0),
    );

    for (const bet of betData) {
      // 检查下注选项
      const betOption = betOptionMap.get(bet.betOptionId);

      if (!betOption) {
        throw new APIException(this.i18n.t('common.errors.bet_option_not_found_or_disabled', { lang: i18nLang }));
      }

      // 获取赔率：优先使用 round_bet_options，否则使用 bet_options
      let odds: number;
      const roundBetOption = roundBetOptionMap.get(bet.betOptionId);

      if (roundBetOption) {
        odds = Number(roundBetOption.odds);
      } else {
        odds = Number(betOption.odds);
      }

      // 验证赔率（如果客户端传入了赔率参数）
      if (bet.odds != 0) {
        const clientOdds = Number(bet.odds);
        if (Math.abs(clientOdds - odds) > 0.001) {
          throw new APIException(this.i18n.t('common.errors.odds_changed', { lang: i18nLang }));
        }
      }

      betOptionsMap.set(bet.betOptionId, { betOption, odds });

      // 检查本次下注金额是否在限额内
      const betAmountDec = new Decimal(bet.betAmount);
      const minBetDec = new Decimal(table.min_bet);
      const maxBetDec = new Decimal(table.max_bet);
      totalBetAmountDec = totalBetAmountDec.plus(betAmountDec);

      if (betAmountDec.lessThan(minBetDec)) {
        throw new APIException(this.i18n.t('common.errors.bet_amount_below_minimum', {
          lang: i18nLang,
          args: { minBet: table.min_bet }
        }));
      }

      if (totalBetAmountDec.greaterThan(maxBetDec)) {
        throw new APIException(this.i18n.t('common.errors.bet_amount_above_maximum', {
          lang: i18nLang,
          args: { maxBet: table.max_bet }
        }));
      }
    }


    // 如果是骰宝游戏，检查对冲下注（大小、单双）
    if (round.game_type_code === GameTypeCode.SICBO) {
      // 合并现有下注和本批次下注
      const allBetOptions = [
        ...existingBets.map(b => b.betOption),
        ...betData.map(b => betOptionsMap.get(b.betOptionId).betOption)
      ];

      // 检查大小对冲
      const hasBig = allBetOptions.some(opt => opt.bet_type === 'big_small' && opt.bet_value === 'big');
      const hasSmall = allBetOptions.some(opt => opt.bet_type === 'big_small' && opt.bet_value === 'small');
      if (hasBig && hasSmall) {
        throw new APIException(this.i18n.t('common.errors.hedging_betting_not_allowed', { lang: i18nLang }));
      }

      // 检查单双对冲
      const hasOdd = allBetOptions.some(opt => opt.bet_type === 'odd_even' && opt.bet_value === 'odd');
      const hasEven = allBetOptions.some(opt => opt.bet_type === 'odd_even' && opt.bet_value === 'even');
      if (hasOdd && hasEven) {
        throw new APIException(this.i18n.t('common.errors.hedging_betting_not_allowed', { lang: i18nLang }));
      }
    }

    // 计算总下注金额
    const totalBetAmount = betData.reduce((sum, bet) => sum.plus(bet.betAmount), new Decimal(0));

    // 开始事务，只处理数据写入操作
    const savedBets = await this.dataSource.transaction(async (manager) => {
      // 创建所有下注记录
      const userBets: UserBet[] = [];

      for (const bet of betData) {
        const { betOption, odds } = betOptionsMap.get(bet.betOptionId);
        const betAmountDec = new Decimal(bet.betAmount);

        const userBet = new UserBet();
        userBet.user_id = userId;
        userBet.table_id = round.table_id;
        userBet.round_id = roundId;
        userBet.bet_option_id = bet.betOptionId;
        userBet.bet_amount = bet.betAmount;
        userBet.odds = odds;

        // 负数赔率逻辑
        const oddsDec = new Decimal(odds);
        if (oddsDec.isNegative()) {
          // 负数 赢100% 输按赔率绝对值
          userBet.potential_win = betAmountDec.toNumber();
          userBet.potential_loss = betAmountDec.times(oddsDec.abs()).toNumber();
        } else {
          userBet.potential_win = betAmountDec.times(oddsDec).toNumber();
          userBet.potential_loss = betAmountDec.toNumber();
        }
        userBet.actual_win = 0;
        userBet.actual_loss = 0;
        userBet.status = BetStatus.PENDING;

        userBets.push(userBet);
      }

      // 批量保存所有下注记录
      const savedBets = await manager.save(UserBet, userBets);

      // 记录日志
      savedBets.forEach((savedBet, index) => {
        const { betOption } = betOptionsMap.get(betData[index].betOptionId);
        this.logger.log(
          `用户 ${userId} 在回合 ${roundId} 下注 [${betOption.name}]：${betData[index].betAmount}，赔率: ${savedBet.odds}`
        );
      });

      // 检查余额是否足够并更新钱包
      const userWallet = await manager.findOneOrFail(UserWallet, {
        where: { user_id: userId },
        lock: { mode: 'pessimistic_write' }
      });
      const balanceDec = new Decimal(userWallet.balance);
      if (balanceDec.lessThan(totalBetAmount)) {
        throw new APIException(this.i18n.t('common.errors.insufficient_balance', { lang: i18nLang }));
      }

      // 更新用户余额：将资金从 balance 转移到 frozen_balance
      const frozenBalanceDec = new Decimal(userWallet.frozen_balance);
      userWallet.balance = balanceDec.minus(totalBetAmount).toNumber();
      userWallet.frozen_balance = frozenBalanceDec.plus(totalBetAmount).toNumber();
      await manager.save(UserWallet, userWallet);

      // 更新回合总下注金额（直接 UPDATE 增加，无需查询和锁定）
      await manager.increment(GameRound, { id: roundId }, 'total_bet_amount', totalBetAmount.toNumber());

      this.logger.log(`用户 ${userId} 下注成功，共 ${betData.length} 笔，总金额: ${totalBetAmount.toNumber()}`);

      return savedBets;
    });

    if (round.game_type_code === GameTypeCode.COCKFIGHT && table.auto_adjust_odds === 1) {
      try {
        await this.queueService.addAdjustCockfightOdds(roundId);
      } catch (error) {
        this.logger.error(`回合 ${roundId} 添加自动赔率调整任务失败: ${error instanceof Error ? error.message : error}`);
      }
    }

    return savedBets;
  }

  async adjustCockfightOdds(roundId: number): Promise<void> {
    const lockKey = `round:auto-odds:${roundId}`;
    const lockValue = await this.acquireRoundOddsLock(lockKey);

    if (!lockValue) {
      this.logger.debug(`回合 ${roundId} 自动调赔率任务正在执行，跳过此次请求`);
      return;
    }

    try {
      await this.dataSource.transaction(async (manager) => {
        const round = await manager.findOne(GameRound, { where: { id: roundId }, relations: ['table'] });

        if (!round) {
          this.logger.log(`回合 ${roundId} 不存在，无法自动调整赔率`);
          return;
        }

        if (round.game_type_code !== GameTypeCode.COCKFIGHT || round.table.auto_adjust_odds !== 1) {
          this.logger.log(`回合 ${roundId} 没有开启自动调整`);
          return;
        }

        if (![GameRoundStatus.WAITING, GameRoundStatus.BETTING].includes(round.status)) {
          this.logger.log(`回合 ${roundId} 状态为 ${round.status}，跳过自动调赔率`);
          return;
        }

        const config = await this.getCockfightAutoAdjustConfig(manager, round);

        const currentState = await this.getCockfightAutoAdjustState(manager, roundId, config);
        await this.applyCockfightAutoAdjustments(manager, roundId, config, currentState);
      });
    } finally {
      await this.redisLockService.release(lockKey, lockValue);
    }
  }

  private async acquireRoundOddsLock(lockKey: string, attempts = 5, delay = 200): Promise<string | null> {
    for (let i = 0; i < attempts; i++) {
      const lockValue = await this.redisLockService.acquire(lockKey, { ttl: 5 });
      if (lockValue) {
        return lockValue;
      }
      await sleep(delay);
    }
    return null;
  }

  private async getCockfightAutoAdjustConfig(manager: EntityManager, round: GameRound): Promise<CockfightAutoAdjustConfig> {
    const table = round.table || await manager.findOne(Table, { where: { id: round.table_id } });
    if (!table) {
      throw new APIException(this.i18n.t('common.errors.table_not_found'));
    }

    const triggerDiffRaw = Number(table.odds_trigger_diff);
    const triggerDiff = Number.isFinite(triggerDiffRaw) && triggerDiffRaw > 0 ? triggerDiffRaw : 5000;

    let meronConfig: { betOptionId: number; odds: number } | null = null;
    let walaConfig: { betOptionId: number; odds: number } | null = null;

    const tableBetOptions = await manager.find(TableBetOption, {
      where: { table_id: table.id },
      relations: ['betOption'],
    });

    if (tableBetOptions.length === 0) {
      throw new APIException(this.i18n.t('common.errors.table_bet_options_missing'));
    }

    tableBetOptions.forEach(opt => {
      const betOption = opt.betOption;
      if (!betOption || betOption.bet_type !== 'winner') {
        return;
      }
      if (betOption.bet_value === 'meron') {
        meronConfig = { betOptionId: opt.bet_option_id, odds: Number(opt.odds) };
      } else if (betOption.bet_value === 'wala') {
        walaConfig = { betOptionId: opt.bet_option_id, odds: Number(opt.odds) };
      }
    });

    if (!meronConfig || !walaConfig) {
      throw new APIException(this.i18n.t('common.errors.table_bet_options_missing'));
    }

    return {
      meronOptionId: meronConfig.betOptionId,
      walaOptionId: walaConfig.betOptionId,
      triggerDiff,
      meronBaseOdds: meronConfig.odds,
      walaBaseOdds: walaConfig.odds,
    };
  }

  private async getCockfightAutoAdjustState(
    manager: EntityManager,
    roundId: number,
    config: CockfightAutoAdjustConfig
  ): Promise<CockfightAutoAdjustState> {
    const rows = await manager
      .createQueryBuilder(UserBet, 'bet')
      .select('bet.bet_option_id', 'betOptionId')
      .addSelect('SUM(bet.bet_amount)', 'totalAmount')
      .where('bet.round_id = :roundId', { roundId })
      .andWhere('bet.status = :status', { status: BetStatus.PENDING })
      .andWhere('bet.bet_option_id IN (:...optionIds)', { optionIds: [config.meronOptionId, config.walaOptionId] })
      .groupBy('bet.bet_option_id')
      .getRawMany();

    const totals = new Map<number, number>();
    rows.forEach(row => {
      totals.set(Number(row.betOptionId), Number(row.totalAmount) || 0);
    });

    const meronTotal = totals.get(config.meronOptionId) || 0;
    const walaTotal = totals.get(config.walaOptionId) || 0;
    const diff = meronTotal - walaTotal;
    const safeTrigger = config.triggerDiff > 0 ? config.triggerDiff : 1;
    const stepCount = Math.floor(Math.abs(diff) / safeTrigger);
    const score = stepCount * Math.sign(diff || 0);

    return { diff, score };
  }

  private async applyCockfightAutoAdjustments(
    manager: EntityManager,
    roundId: number,
    config: CockfightAutoAdjustConfig,
    currentState: CockfightAutoAdjustState
  ): Promise<void> {
    const deltaScore = currentState.score;
    if (deltaScore === 0) {
      return;
    }

    const steps = Math.abs(deltaScore);
    const oddsDelta = Number((steps * 0.01).toFixed(2));
    let meronDelta = deltaScore > 0 ? -oddsDelta : oddsDelta;
    const limit = 0.8;
    if (Math.abs(meronDelta) > limit) {
      meronDelta = meronDelta > 0 ? limit : -limit;
    }
    const walaDelta = -meronDelta;

    await this.updateRoundBetOptionOdds(manager, roundId, config.meronOptionId, config.meronBaseOdds, meronDelta);
    await this.updateRoundBetOptionOdds(manager, roundId, config.walaOptionId, config.walaBaseOdds, walaDelta);

    // WebSocket推送: odds_updated
    const currentRound = await this.getRoundDetailsManager(roundId, manager);
    this.pubsub.publish(this.tablePubsubKey, {
      userId: 0,
      subscriptionId: `table:${currentRound.table_id}`,
      topic: 'odds_updated',
      data: currentRound,
    });

    this.logger.log(
      `回合 ${roundId} 自动调整斗鸡赔率：差额 ${currentState.diff}，` +
      `Meron ${meronDelta >= 0 ? '+' : ''}${meronDelta.toFixed(2)}，` +
      `Wala ${walaDelta >= 0 ? '+' : ''}${walaDelta.toFixed(2)}`
    );
  }

  private async updateRoundBetOptionOdds(
    manager: EntityManager,
    roundId: number,
    betOptionId: number,
    baseOdds: number,
    delta: number
  ): Promise<void> {
    if (delta === 0) {
      return;
    }

    const currentOdds = Number(baseOdds);
    let updatedOdds = new Decimal(currentOdds).plus(delta).toNumber();

    if (updatedOdds > 1) {
      updatedOdds = -(2-updatedOdds);
    } if (updatedOdds <= -1) {
      updatedOdds = 2 + updatedOdds;
    }

    let roundBetOption = await manager.findOneOrFail(RoundBetOption, {
      where: { round_id: roundId, bet_option_id: betOptionId },
    });
    roundBetOption.odds = Number(updatedOdds.toFixed(2));
    await manager.save(RoundBetOption, roundBetOption);
  }

  /**
   * 设置斗鸡游戏结果（不结算）
   */
  async setCockfightResult(resultData: CockfightResultDto): Promise<CockfightResult> {
    const result = await this.dataSource.transaction(async (manager) => {
      const round = await manager.findOne(GameRound, {
        where: { id: resultData.roundId, status: GameRoundStatus.RUNNING },
        lock: { mode: 'pessimistic_write' }
      });

      if (!round || round.game_type_code !== 'cockfight') {
        throw new APIException(this.i18n.t('common.errors.round_not_found_or_not_cockfight'));
      }

      // 创建比赛结果
      const cockfightResult = new CockfightResult();
      cockfightResult.round_id = resultData.roundId;
      cockfightResult.winner = resultData.winner;

      const savedResult = await manager.save(CockfightResult, cockfightResult);

      // 更新回合状态和结果
      round.status = GameRoundStatus.FINISHED;
      round.game_end_time = new Date();
      round.finish_time = new Date();
      round.result_data = {
        winner: resultData.winner
      };

      await manager.save(GameRound, round);

      this.logger.log(`设置回合 ${resultData.roundId} 斗鸡结果: ${resultData.winner} 获胜`);

      return savedResult;
    });

    // 事务提交后，添加到结算队列
    await this.queueService.addSettleRound(resultData.roundId);

    return result;
  }

  /**
   * 设置骰宝游戏结果（不结算）
   */
  async setSicboResult(resultData: SicboResultDto): Promise<SicboResult> {
    const result = await this.dataSource.transaction(async (manager) => {
      const round = await manager.findOne(GameRound, {
        where: { id: resultData.roundId, status: GameRoundStatus.RUNNING },
        lock: { mode: 'pessimistic_write' }
      });

      if (!round || round.game_type_code !== GameTypeCode.SICBO) {
        throw new APIException(this.i18n.t('common.errors.round_not_found_or_not_dice'));
      }

      // 验证骰子值
      const dices = [resultData.dice1, resultData.dice2, resultData.dice3];
      if (dices.some(dice => dice < 1 || dice > 6)) {
        throw new APIException(this.i18n.t('common.errors.invalid_dice_values'));
      }

      // 排序骰子值，确保从小到大
      const sortedDices = [...dices].sort((a, b) => a - b);
      const [dice1, dice2, dice3] = sortedDices;

      // 计算结果
      const totalPoints = sortedDices.reduce((sum, dice) => sum + dice, 0);
      const isSmall = totalPoints >= 3 && totalPoints <= 10 ? 1 : 0;
      const isOdd = totalPoints % 2 === 1 ? 1 : 0;
      const isTriple = sortedDices[0] === sortedDices[1] && sortedDices[1] === sortedDices[2] ? 1 : 0;
      const tripleNumber = isTriple ? sortedDices[0] : null;

      // 创建骰宝结果
      const sicboResult = new SicboResult();
      sicboResult.round_id = resultData.roundId;
      sicboResult.dice1 = dice1;
      sicboResult.dice2 = dice2;
      sicboResult.dice3 = dice3;
      sicboResult.total_points = totalPoints;
      sicboResult.is_small = isSmall;
      sicboResult.is_odd = isOdd;
      sicboResult.is_triple = isTriple;
      sicboResult.triple_number = tripleNumber;

      const savedResult = await manager.save(SicboResult, sicboResult);

      // 更新回合状态和结果
      round.status = GameRoundStatus.FINISHED;
      round.game_end_time = new Date();
      round.finish_time = new Date();
      round.result_data = {
        dice1: dice1,
        dice2: dice2,
        dice3: dice3,
        total_points: totalPoints,
        is_small: isSmall,
        is_odd: isOdd,
        is_triple: isTriple,
        triple_number: tripleNumber
      };

      await manager.save(GameRound, round);

      this.logger.log(`设置回合 ${resultData.roundId} 骰宝结果: [${sortedDices.join(', ')}] = ${totalPoints}`);

      return savedResult;
    });

    // 事务提交后，添加到结算队列
    await this.queueService.addSettleRound(resultData.roundId);

    return result;
  }

  /**
   * 结算回合（内部调用）
   * 优化逻辑：
   * 1. 先检查round是否已结算，已结算直接退出
   * 2. 查出所有pending的user_bet，按userId分组
   * 3. 同个userId的在同一事务中处理，不同userId批量异步处理
   * 4. 每个用户处理完发送round_settled和balance_updated消息
   * 5. 全部处理完后统计win/loss更新到round，修改is_settle和settle_time
   */
  async settleRound(roundId: number, notify: boolean = true): Promise<void> {
    const lockKey = `round:settle:${roundId}`;
    const lockValue = await this.redisLockService.acquire(lockKey, { ttl: 180 });

    if (!lockValue) {
      this.logger.warn(`回合 ${roundId} 结算任务正在执行，跳过本次请求`);
      return;
    }

    try {
      // 查询回合（不在事务中）
      const round = await this.gameRoundRepository.findOne({
        where: { id: roundId, status: GameRoundStatus.FINISHED }
      });

      if (!round) {
        this.logger.warn(`回合 ${roundId} 未找到或未完成`);
        return;
      }

      // 检查是否已结算
      if (round.is_settled == 1) {
        this.logger.log(`回合 ${roundId} 已结算，跳过`);
        return;
      }

      const roundResults: RoundResultCache = {};
      if (round.game_type_code === GameTypeCode.COCKFIGHT) {
        roundResults.cockfightResult = await this.cockfightResultRepository.findOne({
          where: { round_id: round.id },
        });
      } else if (round.game_type_code === GameTypeCode.SICBO) {
        roundResults.sicboResult = await this.sicboResultRepository.findOne({
          where: { round_id: round.id },
        });
      }

      // 获取该回合的所有下注（不在事务中）
      const bets = await this.userBetRepository.find({
        where: { round_id: roundId, status: BetStatus.PENDING },
        relations: ['betOption']
      });

      const failedUsers: number[] = [];
      if (bets.length > 0) {
        // 按userId分组
        const betsByUser = new Map<number, UserBet[]>();
        for (const bet of bets) {
          if (!betsByUser.has(bet.user_id)) {
            betsByUser.set(bet.user_id, []);
          }
          betsByUser.get(bet.user_id).push(bet);
        }

        this.logger.log(`回合 ${roundId} 有 ${bets.length} 笔下注，分属 ${betsByUser.size} 个用户`);

        // 使用 p-limit 控制并发，最多同时100个请求
        const limit = pLimit(100);
        const userEntries = Array.from(betsByUser.entries());

        const settlePromises = userEntries.map(([userId, userBets]) =>
          limit(async () => {
            try {
              await this.settleUserBets(round.table_id ,roundId, userId, userBets, round, notify, roundResults);
            } catch (error) {
              this.logger.error(`用户 ${userId} 结算失败: ${error instanceof Error ? error.message : error}`);
              if (error instanceof Error && error.stack) {
                this.logger.error(error.stack);
              }
              failedUsers.push(userId);
            }
          })
        );

        await Promise.all(settlePromises);
      }

      if (failedUsers.length > 0) {
        this.logger.error(`回合 ${roundId} 有 ${failedUsers.length} 个用户结算失败: ${failedUsers.join(', ')}`);
        return;
      }

      // 全部处理完后，统计总bet/win/loss并更新round
      const settledBets = await this.userBetRepository.find({
        where: {
          round_id: roundId,
          status: In([BetStatus.WIN, BetStatus.LOSE, BetStatus.REFUND])
        }
      });

      let totalBetAmount = 0;
      let totalWinAmount = 0;
      let totalLossAmount = 0;

      for (const bet of settledBets) {
        totalBetAmount += Number(bet.bet_amount);
        if (bet.status === BetStatus.WIN) {
          totalWinAmount += Number(bet.actual_win);
        } else if (bet.status === BetStatus.LOSE) {
          totalLossAmount += Number(bet.actual_loss);
        }
        // REFUND 状态不计入输赢统计
      }

      // 更新round的结算状态和统计数据
      await this.gameRoundRepository.update(roundId, {
        total_bet_amount: totalBetAmount,
        total_win_amount: totalWinAmount,
        total_loss_amount: totalLossAmount,
        is_settled: 1,
        settle_time: new Date()
      });

      this.logger.log(`结算回合 ${roundId} 完成，总下注: ${totalBetAmount}，总获胜金额: ${totalWinAmount}，总失败金额: ${totalLossAmount}`);
    } finally {
      await this.redisLockService.release(lockKey, lockValue);
    }
  }

  /**
   * 结算单个用户的所有下注（在独立事务中）
   * 处理完后发送round_settled和balance_updated消息
   */
  private async settleUserBets(
    tableId: number,
    roundId: number,
    userId: number,
    userBets: UserBet[],
    round: GameRound,
    notify: boolean,
    roundResults: RoundResultCache,
  ): Promise<void> {
    await this.dataSource.transaction(async (manager) => {
      let totalBetAmountDec = new Decimal(0);
      let totalWinAmountDec = new Decimal(0);
      let totalLossAmountDec = new Decimal(0);
      let totalNetAmountDec = new Decimal(0);

      // 处理该用户的所有下注
      const settleTime = new Date();
      const updatedBets: UserBet[] = [];

      for (const bet of userBets) {
        const betResult = this.checkBetWin(bet, round, roundResults);
        const isWin = betResult.isWin;
        const isRefund = betResult.isRefund || false;
        const multiplier = betResult.multiplier || 1;

        let winAmount = 0;
        let lossAmount = 0;

        const betAmountDec = new Decimal(bet.bet_amount);
        totalBetAmountDec = totalBetAmountDec.plus(betAmountDec);

        if (isRefund) {
          // 退款逻辑：投注和局时MERON/WALA需要退款
          bet.status = BetStatus.REFUND;
          bet.actual_win = 0;
          bet.actual_loss = 0;
          // 退款金额不影响输赢统计，只返还本金
        } else if (isWin) {
          // 对于 single_dice，需要根据出现次数调整赔率和奖金
          if (bet.betOption.bet_type === 'single_dice') {
            const baseOdds = new Decimal(bet.odds);
            const actualOdds = baseOdds.times(multiplier);

            bet.odds = actualOdds.toNumber();

            if (actualOdds.isNegative()) {
              winAmount = betAmountDec.toNumber();
              bet.potential_loss = betAmountDec.times(actualOdds.abs()).toNumber();
            } else {
              winAmount = betAmountDec.times(actualOdds).toNumber();
            }
            bet.potential_win = winAmount;
          } else {
            winAmount = Number(bet.potential_win);
          }

          bet.status = BetStatus.WIN;
          bet.actual_win = winAmount;
          bet.actual_loss = 0;
          totalWinAmountDec = totalWinAmountDec.plus(winAmount);
          totalNetAmountDec = totalNetAmountDec.plus(winAmount);
        } else {
          lossAmount = Number(bet.potential_loss);
          bet.status = BetStatus.LOSE;
          bet.actual_win = 0;
          bet.actual_loss = lossAmount;
          totalLossAmountDec = totalLossAmountDec.plus(lossAmount);
          totalNetAmountDec = totalNetAmountDec.minus(lossAmount);
        }

        bet.settle_time = settleTime;
        updatedBets.push(bet);
      }

      // 批量保存所有下注记录
      await manager.save(UserBet, updatedBets);

      // 更新用户余额（一次性处理该用户的所有下注）
      const userWallet = await manager.findOne(UserWallet, {
        where: { user_id: userId },
        lock: { mode: 'pessimistic_write' }
      });

      const balanceDec = new Decimal(userWallet.balance);
      const frozenBalanceDec = new Decimal(userWallet.frozen_balance);
      const totalBefore = balanceDec.plus(frozenBalanceDec).toNumber();

      // 从冻结余额中扣除所有下注金额
      userWallet.frozen_balance = frozenBalanceDec.minus(totalBetAmountDec).toNumber();

      // 计算净收益
      if (totalNetAmountDec.greaterThan(0)) {
        // 获胜：返还本金 + 奖金
        userWallet.balance = balanceDec.plus(totalBetAmountDec).plus(totalNetAmountDec).toNumber();
      } else if (totalNetAmountDec.lessThan(0)) {
        // 失败：只退回差额
        const returnAmount = totalBetAmountDec.minus(totalNetAmountDec.abs());
        userWallet.balance = balanceDec.plus(returnAmount).toNumber();
      } else {
        // 平局：返还本金
        userWallet.balance = balanceDec.plus(totalBetAmountDec).toNumber();
      }

      const totalAfter = new Decimal(userWallet.balance).plus(userWallet.frozen_balance).toNumber();

      // 记录余额变动日志
      if (totalNetAmountDec.greaterThan(0)) {
        const walletLog = new UserWalletLog();
        walletLog.user_id = userId;
        walletLog.type = WalletLogType.WIN;
        walletLog.amount = totalNetAmountDec.toNumber();
        walletLog.before = totalBefore;
        walletLog.after = totalAfter;
        walletLog.related_id = roundId;
        walletLog.related_type = 'game_round';
        walletLog.description = `Settled round #${round.round_number}`;
        await manager.save(UserWalletLog, walletLog);
      } else if (totalNetAmountDec.lessThan(0)) {
        const walletLog = new UserWalletLog();
        walletLog.user_id = userId;
        walletLog.type = WalletLogType.BET;
        walletLog.amount = totalNetAmountDec.toNumber();
        walletLog.before = totalBefore;
        walletLog.after = totalAfter;
        walletLog.related_id = roundId;
        walletLog.related_type = 'game_round';
        walletLog.description = `Settled round #${round.round_number}`;
        await manager.save(UserWalletLog, walletLog);
      }

      await manager.save(UserWallet, userWallet);

      // 事务提交后，发送消息
      if (notify) {
        const netResult = totalNetAmountDec.toNumber();
        const totalWinAmount = totalWinAmountDec.toNumber();
        const totalLossAmount = totalLossAmountDec.toNumber();
        const finalStatus = netResult > 0 ? 'win' : (netResult < 0 ? 'loss' : 'draw');

        this.pubsub.publish(this.tablePubsubKey, {
          userId: userId,
          subscriptionId: `table:${tableId}`,
          topic: 'round_settled',
          data: {
            round_id: roundId,
            round_number: round.round_number,
            status: finalStatus,
            win: totalWinAmount,
            loss: totalLossAmount,
            net: netResult,
          },
        });

        this.pubsub.publish(this.tablePubsubKey, {
          userId: userId,
          subscriptionId: `table:${tableId}`,
          topic: 'balance_updated',
          data: {
            balance: userWallet.balance,
          },
        });

        this.logger.log(`用户 ${userId} 结算完成，win: ${totalWinAmount}, loss: ${totalLossAmount}, net: ${netResult}`);
      }
    });
  }

  /**
   * 取消回合
   */
  async cancelRound(roundId: number, reason?: string): Promise<void> {
    const now = new Date();
    await this.dataSource.transaction(async (manager) => {
      const round = await manager.findOne(GameRound, {
        where: { id: roundId, status: In([GameRoundStatus.WAITING, GameRoundStatus.BETTING, GameRoundStatus.RUNNING]) },
        lock: { mode: 'pessimistic_write' }
      });

      if (!round) {
        throw new APIException(this.i18n.t('common.errors.round_not_found_or_ended'));
      }

      round.status = GameRoundStatus.CANCELLED;
      round.game_end_time = now;
      round.finish_time = now;
      round.is_refunded = 0;
      round.refund_time = null;
      if (reason) {
        round.result_data = { cancelled_reason: reason };
      }
      await manager.save(GameRound, round);
    });

    await this.queueService.addRefundRound(roundId);
    this.logger.log(`取消回合 ${roundId}，已加入退款队列`);
  }

  /**
   * 退款已取消的回合（由队列或定时任务触发）
   */
  async refundRound(roundId: number, notify: boolean = true): Promise<void> {
    const lockKey = `round:refund:${roundId}`;
    const lockValue = await this.redisLockService.acquire(lockKey, { ttl: 180 });

    if (!lockValue) {
      this.logger.warn(`回合 ${roundId} 退款任务正在执行，跳过本次请求`);
      return;
    }

    try {
      const round = await this.gameRoundRepository.findOne({ where: { id: roundId } });

      if (!round) {
        this.logger.warn(`回合 ${roundId} 不存在，跳过退款`);
        return;
      }

      if (round.status !== GameRoundStatus.CANCELLED) {
        this.logger.warn(`回合 ${roundId} 状态为 ${round.status}，无需退款`);
        return;
      }

      if (round.is_refunded === 1) {
        this.logger.log(`回合 ${roundId} 已退款，跳过`);
        return;
      }

      const pendingBets = await this.userBetRepository.find({
        where: { round_id: roundId, status: BetStatus.PENDING },
      });

      if (pendingBets.length === 0) {
        await this.gameRoundRepository.update(roundId, {
          is_refunded: 1,
          refund_time: new Date(),
        });
        this.logger.log(`回合 ${roundId} 无待退款下注，标记为已退款`);
        return;
      }

      const betsByUser = new Map<number, UserBet[]>();
      for (const bet of pendingBets) {
        if (!betsByUser.has(bet.user_id)) {
          betsByUser.set(bet.user_id, []);
        }
        betsByUser.get(bet.user_id).push(bet);
      }

      const limit = pLimit(100);
      const failedUsers: number[] = [];
      const refundResults: RefundUserBetsResult[] = [];

      const userEntries = Array.from(betsByUser.entries());
      await Promise.all(
        userEntries.map(([userId, userBets]) =>
          limit(async () => {
            try {
              const result = await this.refundUserBets(round.table_id, roundId, userId, userBets, notify);
              if (result) {
                refundResults.push(result);
              }
            } catch (error) {
              const message = error instanceof Error ? error.message : String(error);
              this.logger.error(`用户 ${userId} 退款失败: ${message}`);
              if (error instanceof Error && error.stack) {
                this.logger.error(error.stack);
              }
              failedUsers.push(userId);
            }
          })
        )
      );

      if (failedUsers.length > 0) {
        throw new Error(`回合 ${roundId} 存在退款失败的用户: ${failedUsers.join(', ')}`);
      }

      const remaining = await this.userBetRepository.count({
        where: { round_id: roundId, status: BetStatus.PENDING },
      });

      if (remaining > 0) {
        throw new Error(`回合 ${roundId} 仍有 ${remaining} 笔下注待退款`);
      }

      await this.gameRoundRepository.update(roundId, {
        is_refunded: 1,
        refund_time: new Date(),
      });

      this.logger.log(`回合 ${roundId} 退款完成，共处理 ${pendingBets.length} 笔下注`);
    } finally {
      await this.redisLockService.release(lockKey, lockValue);
    }
  }

  /**
   * 获取活跃回合
   */
  async getActiveRounds(tableId?: number): Promise<GameRound[]> {
    const where: any = {
      status: In([GameRoundStatus.WAITING, GameRoundStatus.BETTING, GameRoundStatus.RUNNING])
    };

    if (tableId) {
      where.table_id = tableId;
    }

    return this.gameRoundRepository.find({
      where,
      relations: ['table', 'host', 'dealer'],
      order: { created_at: 'DESC' }
    });
  }

  /**
   * 获取历史回合（已完成）
   */
  async getPastRounds(tableId?: number, limit = 10, page = 1): Promise<{ list: GameRound[]; total: number }> {
    const safeLimit = Math.max(Number(limit) || 10, 1);
    const safePage = Math.max(Number(page) || 1, 1);
    const where: any = {
      status: In([GameRoundStatus.FINISHED]),
      is_deleted: 0,
    };

    if (tableId) {
      where.table_id = tableId;
    }

    // 检查是否只获取当日的回合
    const onlyTodayRounds = await this.keyValueService.getValue(KvType.ONLY_TODAY_ROUNDS);
    if (onlyTodayRounds === 'true') {
      const time = moment().hour(6).minute(0).second(0).toDate();
      where.created_at = MoreThanOrEqual(time);
    }

    const [rounds, total] = await this.gameRoundRepository.findAndCount({
      where,
      relations: ['table', 'cockfightResult', 'sicboResult'],
      order: { id: 'DESC' },
      skip: (safePage - 1) * safeLimit,
      take: safeLimit,
    });

    return {
      list: rounds,
      total,
    };
  }

  /**
   * 获取最后一个活跃回合
   */
    async getLastActiveRound(tableId: number): Promise<GameRound> {
      const where: any = {
        status: In([GameRoundStatus.WAITING, GameRoundStatus.BETTING, GameRoundStatus.RUNNING]),
        table_id: tableId,
      };
      return this.gameRoundRepository.findOne({
        where,
        relations: [
          'table',
          'host',
          'dealer',
          'cockfightResult',
          'sicboResult',
          'roundBetOptions',
        ],
        order: { id: 'DESC' }
      });
    }

  /**
   * 获取回合详情
   */
  async getRoundDetails(roundId: number): Promise<GameRound> {
    const round = await this.gameRoundRepository.findOne({
      where: { id: roundId },
      relations: [
        'table',
        'host',
        'dealer',
        'cockfightResult',
        'sicboResult',
        'roundBetOptions',
      ]
    });

    if (!round) {
      throw new APIException(this.i18n.t('common.errors.round_not_found'));
    }

    return round;
  }

  /**
   * 获取回合详情
   */
  async getRoundDetailsManager(roundId: number, manager: EntityManager): Promise<GameRound> {
    const round = await manager.findOne(GameRound, {
      where: { id: roundId },
      relations: [
        'table',
        'host',
        'dealer',
        'cockfightResult',
        'sicboResult',
        'roundBetOptions',
      ]
    });

    if (!round) {
      throw new APIException(this.i18n.t('common.errors.round_not_found'));
    }

    return round;
  }

  /**
   * 获取回合详情
   */
  async getRound(roundId: number): Promise<GameRound> {
    const round = await this.gameRoundRepository.findOne({
      where: { id: roundId },
    });

    if (!round) {
      throw new APIException(this.i18n.t('common.errors.round_not_found'));
    }

    return round;
  }

  /**
   * 获取投注选项并关联回合赔率
   * 返回结构：betOptions[].roundBetOptions[]
   */
  async getBetOptionsWithRoundOdds(roundId: number, gameTypeCode: string): Promise<BetOption[]> {
    // 获取该游戏类型的所有投注选项
    const betOptions = await this.betOptionRepository.find({
      where: { game_type_code: gameTypeCode, status: 1 },
      order: { sort_order: 'ASC' }
    });

    // 获取该回合的所有自定义赔率
    const roundBetOptions = await this.roundBetOptionRepository.find({
      where: { round_id: roundId }
    });

    // 为每个 betOption 附加对应的 roundBetOptions
    const betOptionsWithRoundOdds = betOptions.map(betOption => {
      const relatedRoundBetOptions = roundBetOptions.filter(
        rbo => rbo.bet_option_id === betOption.id
      );
      return {
        ...betOption,
        roundBetOptions: relatedRoundBetOptions
      };
    });

    return betOptionsWithRoundOdds as any;
  }

  /**
   * 获取回合的投注选项（合并 round_bet_options 和 bet_options）
   * 如果 round_bet_options 存在，则使用自定义赔率，否则使用默认赔率
   */
  async getBetOptionsForRound(roundId: number) {
    const round = await this.gameRoundRepository.findOne({
      where: { id: roundId }
    });

    if (!round) {
      throw new APIException(this.i18n.t('common.errors.round_not_found'));
    }

    // 获取该游戏类型的所有投注选项
    const betOptions = await this.betOptionRepository.find({
      where: { game_type_code: round.game_type_code, status: 1 },
      order: { sort_order: 'ASC' }
    });

    // 获取该回合的自定义赔率
    const roundBetOptions = await this.roundBetOptionRepository.find({
      where: { round_id: roundId }
    });

    // 创建赔率映射表
    const oddsMap = new Map<number, number>();
    roundBetOptions.forEach(rbo => {
      oddsMap.set(rbo.bet_option_id, Number(rbo.odds));
    });

    // 合并结果：优先使用 round_bet_options 的赔率
    return betOptions.map(opt => ({
      id: opt.id,
      gameTypeCode: opt.game_type_code,
      betType: opt.bet_type,
      betValue: opt.bet_value,
      name: opt.name,
      odds: oddsMap.has(opt.id) ? oddsMap.get(opt.id) : Number(opt.odds),
      description: opt.description,
      sortOrder: opt.sort_order,
      hasCustomOdds: oddsMap.has(opt.id), // 标记是否使用了自定义赔率
    }));
  }

  /**
   * 更新回合的投注选项赔率
   * 只能在 WAITING 或 BETTING 状态下更新
   */
  async updateRoundBetOptions(roundId: number, updates: Array<{ betOptionId: number; odds: number }>) {
    return this.dataSource.transaction(async (manager) => {
      const round = await manager.findOne(GameRound, {
        where: { id: roundId }
      });

      if (!round) {
        throw new APIException(this.i18n.t('common.errors.round_not_found'));
      }

      // 只允许在 WAITING 或 BETTING 状态下更新赔率
      if (![GameRoundStatus.WAITING, GameRoundStatus.BETTING].includes(round.status)) {
        throw new APIException(this.i18n.t('common.errors.can_only_update_odds_in_waiting_or_betting'));
      }

      const results = [];
      for (const update of updates) {
        // 检查 bet_option 是否存在
        const betOption = await manager.findOne(BetOption, {
          where: { id: update.betOptionId, game_type_code: round.game_type_code, status: 1 }
        });

        if (!betOption) {
          throw new APIException(this.i18n.t('common.errors.bet_option_not_exist_or_disabled', {
            args: { betOptionId: update.betOptionId }
          }));
        }

        // 查找是否已存在 round_bet_option
        let roundBetOption = await manager.findOne(RoundBetOption, {
          where: { round_id: roundId, bet_option_id: update.betOptionId }
        });

        if (roundBetOption) {
          // 更新现有赔率
          roundBetOption.odds = update.odds;
          await manager.save(RoundBetOption, roundBetOption);
        } else {
          // 创建新的 round_bet_option
          roundBetOption = manager.create(RoundBetOption, {
            round_id: roundId,
            bet_option_id: update.betOptionId,
            odds: update.odds
          });
          await manager.save(RoundBetOption, roundBetOption);
        }

        results.push(roundBetOption);
      }

      this.logger.log(`更新回合 ${roundId} 的 ${results.length} 个投注选项赔率`);
      return results;
    });
  }

  /**
   * 获取有效游戏桌子列表
   */
  async getActiveTables(gameTypeCode?: string): Promise<Table[]> {
    const where: any = {
      status: 1
    };

    if (gameTypeCode) {
      where.game_type_code = gameTypeCode;
    }

    const tables = await this.tableRepository.find({
      where,
      relations: ['gameType', 'betOptions', 'liveRooms'],
      order: { id: 'ASC' }
    });

    // 只保留 status=1 的 liveRooms 并隐藏 push_url
    tables.forEach(table => {
      if (table.liveRooms) {
        table.liveRooms = table.liveRooms.filter(liveRoom => liveRoom.status === 1);
        table.liveRooms.forEach(liveRoom => {
          liveRoom.push_url = '';
          liveRoom.tc_live_license_url = this.configService.tcliveConfig.liveLicenseUrl;
        });
      }
    });

    return tables;
  }

  /**
   * 检查下注是否获胜
   * 返回值：{ isWin: boolean, isRefund?: boolean, multiplier?: number }
   * isRefund: 用于斗鸡游戏，当结果是BDD和局时，MERON/WALA需要退款
   * multiplier: 用于 single_dice 类型，表示出现次数（1/2/3倍）
   */
  private checkBetWin(bet: UserBet, round: GameRound, roundResults: RoundResultCache): { isWin: boolean; isRefund?: boolean; multiplier?: number } {
    const betOption = bet.betOption;
    const gameType = round.game_type_code;

    if (gameType === 'cockfight') {
      const cockfightResult = roundResults.cockfightResult;

      if (!cockfightResult) throw new APIException('Resut not found');

      // 检查斗鸡下注结果
      if (betOption.bet_type === 'winner') {
        // 如果开奖结果是BDD和局
        if (cockfightResult.winner === CockfightWinner.BDD) {
          // 如果投注的是BDD，则获胜
          if (betOption.bet_value === CockfightWinner.BDD) {
            return { isWin: true };
          }
          // 如果投注的是MERON或WALA，则退款
          if (betOption.bet_value === CockfightWinner.MERON || betOption.bet_value === CockfightWinner.WALA) {
            return { isWin: false, isRefund: true };
          }
        }
        // 其他情况按正常输赢判断
        return { isWin: betOption.bet_value === cockfightResult.winner };
      }
    } else if (gameType === GameTypeCode.SICBO) {
      const sicboResult = roundResults.sicboResult;

      if (!sicboResult) throw new APIException('Resut not found');

      // 检查骰宝游戏下注结果
      switch (betOption.bet_type) {
        case 'big_small':
          if (sicboResult.is_triple) {
            // 豹子时:成功方退款,失败方输
            const isWinner = betOption.bet_value === (sicboResult.is_small ? 'small' : 'big');
            return { isWin: false, isRefund: isWinner };
          }
          return { isWin: betOption.bet_value === (sicboResult.is_small ? 'small' : 'big') };

        case 'odd_even':
          if (sicboResult.is_triple) {
            // 豹子时:成功方退款,失败方输
            const isWinner = betOption.bet_value === (sicboResult.is_odd ? 'odd' : 'even');
            return { isWin: false, isRefund: isWinner };
          }
          return { isWin: betOption.bet_value === (sicboResult.is_odd ? 'odd' : 'even') };

        case 'total_points':
          return { isWin: parseInt(betOption.bet_value) === sicboResult.total_points };

        case 'specific_triple':
          return { isWin: sicboResult.is_triple && parseInt(betOption.bet_value) === sicboResult.triple_number };

        case 'any_triple':
          return { isWin: sicboResult.is_triple === 1 };

        case 'specific_double':
          const targetNumber = parseInt(betOption.bet_value);
          const dices = [sicboResult.dice1, sicboResult.dice2, sicboResult.dice3];
          return { isWin: dices.filter(dice => dice === targetNumber).length >= 2 };

        case 'single_dice':
          const singleNumber = parseInt(betOption.bet_value);
          const singleDices = [sicboResult.dice1, sicboResult.dice2, sicboResult.dice3];
          const count = singleDices.filter(dice => dice === singleNumber).length;
          return { isWin: count > 0, multiplier: count }; // 出现次数作为倍数

        case 'dice_combination':
          const [num1, num2] = betOption.bet_value.split('-').map(n => parseInt(n));
          const comboDices = [sicboResult.dice1, sicboResult.dice2, sicboResult.dice3];
          return { isWin: comboDices.includes(num1) && comboDices.includes(num2) };
      }
    }

    return { isWin: false };
  }

  private async refundUserBets(tableId: number, roundId: number, userId: number, userBets: UserBet[], notify: boolean): Promise<RefundUserBetsResult | null> {
    return this.dataSource.transaction(async (manager) => {
      const refundTime = new Date();
      let totalRefundDec = new Decimal(0);
      const refunds: RefundBetInfo[] = [];

      for (const bet of userBets) {
        const betAmountDec = new Decimal(bet.bet_amount);
        totalRefundDec = totalRefundDec.plus(betAmountDec);
        bet.status = BetStatus.REFUND;
        bet.settle_time = refundTime;
        refunds.push({
          betId: bet.id,
          roundId: bet.round_id,
          refundAmount: betAmountDec.toNumber(),
        });
      }

      const userWallet = await manager.findOne(UserWallet, {
        where: { user_id: userId },
        lock: { mode: 'pessimistic_write' },
      });

      if (!userWallet) {
        throw new APIException(this.i18n.t('common.errors.wallet_not_found'));
      }

      const balanceDec = new Decimal(userWallet.balance);
      const frozenBalanceDec = new Decimal(userWallet.frozen_balance);

      userWallet.balance = balanceDec.plus(totalRefundDec).toNumber();
      userWallet.frozen_balance = frozenBalanceDec.minus(totalRefundDec).toNumber();

      await manager.save(UserBet, userBets);
      await manager.save(UserWallet, userWallet);

      const result: RefundUserBetsResult = {
        userId,
        balance: userWallet.balance,
        refunds,
      };

      if (notify) {
        for (const refund of result.refunds) {
          this.pubsub.publish(this.tablePubsubKey, {
            userId: result.userId,
            subscriptionId: `table:${tableId}`,
            topic: 'bet_refunded',
            data: {
              betId: refund.betId,
              roundId: refund.roundId,
              refundAmount: refund.refundAmount,
            },
          });
        }

        this.pubsub.publish(this.tablePubsubKey, {
          userId: result.userId,
          subscriptionId: `table:${tableId}`,
          topic: 'balance_updated',
          data: {
            balance: result.balance,
          },
        });
      }

      return result;
    });
  }

  /**
   * 获取用户投注记录
   */
  async getUserBets(
    userId: number,
    page: number,
    limit: number,
    tableId?: number,
    gameTypeCode?: string,
    timeRange?: string,
    status?: string,
    tableIds?: string,
  ) {
    const queryBuilder = this.userBetRepository
      .createQueryBuilder('bet')
      .leftJoinAndSelect('bet.betOption', 'betOption')
      .leftJoinAndSelect('bet.round', 'round')
      .leftJoinAndSelect('round.sicboResult', 'sicboResult')
      .leftJoinAndSelect('round.cockfightResult', 'cockfightResult')
      .leftJoinAndSelect('bet.table', 'table')
      .where('bet.user_id = :userId', { userId });

    if (tableId) {
      queryBuilder.andWhere('bet.table_id = :tableId', { tableId });
    }

    if (tableIds) {
      const ids = tableIds.split(',').map(id => Number(id.trim()));
      queryBuilder.andWhere('bet.table_id IN (:...ids)', { ids });
    }

    // 游戏类型筛选：all/cockfight/sicbo
    if (gameTypeCode && gameTypeCode !== 'all') {
      queryBuilder.andWhere('round.game_type_code = :gameTypeCode', { gameTypeCode });
    }

    // 时间范围筛选：all/today/week/month
    if (timeRange && timeRange !== 'all') {
      const now = moment();
      let startTime: Date;

      switch (timeRange) {
        case 'today':
          startTime = now.startOf('day').toDate();
          break;
        case 'week':
          startTime = now.startOf('week').toDate();
          break;
        case 'month':
          startTime = now.startOf('month').toDate();
          break;
      }

      if (startTime) {
        queryBuilder.andWhere('bet.bet_time >= :startTime', { startTime });
      }
    }

    // 状态筛选：all/pending/win/loss/cancelled/refund
    if (status && status !== 'all') {
      queryBuilder.andWhere('bet.status = :status', { status: status });
    }

    const [list, total] = await queryBuilder
      .orderBy('bet.bet_time', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    // 计算今日统计数据
    const todayStart = moment().startOf('day').toDate();

    const todayStatsQuery = this.userBetRepository
      .createQueryBuilder('bet')
      .leftJoin('bet.round', 'round')
      .where('bet.user_id = :userId', { userId })
      .andWhere('bet.bet_time >= :todayStart', { todayStart });

    // 应用相同的筛选条件（除了分页和时间范围）
    if (tableId) {
      todayStatsQuery.andWhere('bet.table_id = :tableId', { tableId });
    }
    if (gameTypeCode && gameTypeCode !== 'all') {
      todayStatsQuery.andWhere('round.game_type_code = :gameTypeCode', { gameTypeCode });
    }

    const todayBets = await todayStatsQuery.getMany();

    const todayBetCount = todayBets.length;
    const todayWinCount = todayBets.filter(bet => bet.status === BetStatus.WIN).length;
    const todayLoseCount = todayBets.filter(bet => bet.status === BetStatus.LOSE).length;

    const todayWagered = todayBets.reduce((sum, bet) => {
      return new Decimal(sum).plus(bet.bet_amount).toNumber();
    }, 0);

    const todayPnl = todayBets.reduce((sum, bet) => {
      if (bet.status === BetStatus.WIN) {
        return new Decimal(sum).plus(bet.actual_win).toNumber();
      } else if (bet.status === BetStatus.LOSE) {
        return new Decimal(sum).minus(bet.actual_loss).toNumber();
      }
      return sum;
    }, 0);

    const settledCount = todayWinCount + todayLoseCount;
    const todayWinRate = settledCount > 0 ? new Decimal(todayWinCount).div(settledCount).times(100).toDecimalPlaces(2).toNumber() : 0;

    return {
      list,
      total,
      today_stats: {
        today_bet_count: todayBetCount,
        today_win_count: todayWinCount,
        today_lose_count: todayLoseCount,
        today_wagered: todayWagered,
        today_pnl: todayPnl,
        today_win_rate: todayWinRate,
      }
    };
  }

  /**
   * 检查超时未结算的回合
   */
  async checkUnsettledRounds(): Promise<void> {
    this.logger.debug('开始检查超时未结算的回合');

    // 计算10分钟前的时间
    const tenMinutesAgo = new Date(Date.now() - 10 * 60 * 1000);

    // 查询 finish_time 超过10分钟且未结算的回合
    const unsettledRounds = await this.gameRoundRepository.find({
      where: {
        status: GameRoundStatus.FINISHED,
        is_settled: 0,
        finish_time: LessThan(tenMinutesAgo),
      },
      order: { finish_time: 'ASC' },
      take: 100, // 每次最多处理100个
    });

    if (unsettledRounds.length > 0) {
      this.logger.warn(`发现 ${unsettledRounds.length} 个超时未结算的回合`);

      for (const round of unsettledRounds) {
        try {
          this.logger.debug(`开始容错结算回合 ${round.id}，finish_time: ${round.finish_time}`);
          await this.settleRound(round.id, false);
          this.logger.debug(`回合 ${round.id} 容错结算成功`);
        } catch (error) {
          this.logger.error(
            `回合 ${round.id} 容错结算失败:`,
            error instanceof Error ? error.stack : error
          );
        }
      }
    }

    this.logger.debug('检查超时未结算回合完成');
  }

  /**
   * 检查待退款的回合
   */
  async checkPendingRefundRounds(): Promise<void> {
    this.logger.debug('开始检查待退款的回合');

    const tenMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);

    const pendingRefundRounds = await this.gameRoundRepository.find({
      where: {
        status: GameRoundStatus.CANCELLED,
        is_refunded: 0,
        game_end_time: LessThan(tenMinutesAgo),
      },
      order: { game_end_time: 'ASC' },
      take: 100,
    });

    if (pendingRefundRounds.length === 0) {
      this.logger.debug('未发现待退款的回合');
      return;
    }

    this.logger.warn(`发现 ${pendingRefundRounds.length} 个待退款的回合`);

    for (const round of pendingRefundRounds) {
      try {
        this.logger.debug(`开始容错退款回合 ${round.id}，game_end_time: ${round.game_end_time}`);
        await this.refundRound(round.id, false);
        this.logger.debug(`回合 ${round.id} 容错退款成功`);
      } catch (error) {
        this.logger.error(
          `回合 ${round.id} 容错退款失败:`,
          error instanceof Error ? error.stack : error
        );
      }
    }

    this.logger.debug('待退款回合检查完成');
  }

  /**
   * 取消超过12小时仍未完成/未取消的回合
   */
  async cancelExpiredRounds(): Promise<void> {
    const cutoff = new Date(Date.now() - 12 * 60 * 60 * 1000);
    const statuses = [
      GameRoundStatus.WAITING,
      GameRoundStatus.BETTING,
      GameRoundStatus.RUNNING,
    ];

    const result = await this.gameRoundRepository.createQueryBuilder()
      .update(GameRound)
      .set({
        status: GameRoundStatus.CANCELLED,
        is_deleted: 1,
      })
      .where('status IN (:...statuses)', { statuses })
      .andWhere('is_deleted = 0')
      .andWhere('created_at < :cutoff', { cutoff })
      .execute();

    if (result.affected && result.affected > 0) {
      this.logger.warn(`强制取消 ${result.affected} 个超过12小时未完成的回合`);
    }
  }

  /**
   * 生成回合号
   */
  private async generateRoundNumber(_gameType: string, tableId: number): Promise<string> {
    // 获取该桌子的最后一条记录
    const lastRound = await this.gameRoundRepository.findOne({
      where: { table_id: tableId },
      order: { id: 'DESC' }
    });

    let nextNumber: number;
    if (lastRound && lastRound.round_number) {
      // 从最后的 round_number 中提取数字部分并 +1
      const match = lastRound.round_number.match(/\d+$/);
      if (match) {
        nextNumber = parseInt(match[0]) + 1;
      } else {
        nextNumber = 10000;
      }
    } else {
      // 不存在则从 10000 开始
      nextNumber = 10000;
    }

    return nextNumber.toString();
  }
}
