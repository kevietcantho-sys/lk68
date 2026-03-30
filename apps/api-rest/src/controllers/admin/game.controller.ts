import {
  Controller,
  Get,
  Post,
  Put,
  Body,
  Query,
  Param,
  Request,
} from '@nestjs/common';
import { AuthAdmin, AuthUser } from 'src/decorators';
import { GameService } from 'src/services/game.service';
import { LiveService } from 'src/services/live.service';
import { PubSubService } from 'src/pubsub/pubsub.service';
import { ApiConfigService } from 'src/shared/api-config.service';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like, In } from 'typeorm';
import { BetOption } from 'src/models/BetOption';
import { TableBetOption } from 'src/models/TableBetOption';
import { GameRound } from 'src/models/GameRound';
import { Table } from 'src/models/Table';
import { UserBet } from 'src/models/UserBet';
import { LiveRoom } from 'src/models/LiveRoom';
import { LiveRoomType } from 'src/constants/LiveRoomType';
import { generateRandomCode, generateRandomLetter } from 'src/utils/randomCode';
import { AdminLogService } from 'src/services/adminLog.service';
import { IpAddress } from 'src/utils/ipAddress';
import { Admin } from 'src/models/Admin';
import { GameRoundStatus } from 'src/constants/GameRoundStatus';
import { GameTypeCode } from 'src/constants/GameTypeCode';
import { I18nService } from 'nestjs-i18n';
import { APIException } from 'src/exceptions';
import { RoundResultAdjustment } from 'src/models/RoundResultAdjustment';

@Controller('/admin/game')
export class AdminGameController {
  private readonly tablePubsubKey = 'websocket:table';

  constructor(
    private gameService: GameService,
    private liveService: LiveService,
    private readonly pubsub: PubSubService,
    private readonly adminLogService: AdminLogService,
    private readonly i18n: I18nService,
    private readonly configService: ApiConfigService,
    @InjectRepository(BetOption)
    private readonly betOptionRepository: Repository<BetOption>,
    @InjectRepository(TableBetOption)
    private readonly tableBetOptionRepository: Repository<TableBetOption>,
    @InjectRepository(GameRound)
    private readonly gameRoundRepository: Repository<GameRound>,
    @InjectRepository(Table)
    private readonly tableRepository: Repository<Table>,
    @InjectRepository(LiveRoom)
    private readonly liveRoomRepository: Repository<LiveRoom>,
    @InjectRepository(UserBet)
    private readonly userBetRepository: Repository<UserBet>,
    @InjectRepository(RoundResultAdjustment)
    private readonly roundResultAdjustmentRepository: Repository<RoundResultAdjustment>,
  ) {}

  /**
   * 获取所有桌子（包括离线的）
   */
  @Get('/tables')
  @AuthAdmin()
  async getAllTables(@Query() query: any, @AuthUser() admin: Admin) {
    const { gameType, status, name } = query;
    const where: any = {};
    if (gameType) {
      where.game_type_code = gameType;
    }
    if (status !== '') {
      where.status = status;
    }
    if (name) {
      where.name = name;
    }
    where.is_deleted = 0;
    if (admin.table_id) {
        where.id = admin.table_id;
    }
    const tables = await this.tableRepository.find({
      where,
      relations: ['gameType', 'betOptions', 'tableBetOptions', 'tableBetOptions.betOption'],
      order: { id: 'DESC' },
    });
    return tables;
  }

  /**
   * Get API Key for a table
   */
  @Get('/tables/api-key')
  @AuthAdmin()
  async getTableApiKey(@Query() query: any) {
    const { id } = query;
    const table = await this.tableRepository.findOne({ where: { id: Number(id) } });
    if (!table) {
      throw new APIException(this.i18n.t('common.not_found'));
    }
    if (!table.api_key) {
      table.api_key = generateRandomCode(48);
      await this.tableRepository.save(table);
    }
    return { apiKey: table.api_key };
  }

  /**
   * Reset API Key for a table
   */
  @Post('/tables/reset-api-key')
  @AuthAdmin()
  async resetTableApiKey(@Body() body: any) {
    const { id } = body;
    const table = await this.tableRepository.findOne({ where: { id: Number(id) } });
    if (!table) {
      throw new APIException(this.i18n.t('common.not_found'));
    }
    table.api_key = generateRandomCode(48);
    await this.tableRepository.save(table);
    return { apiKey: table.api_key };
  }

  /**
   * 获取单个桌子详情
   */
  @Get('/tables/detail')
  @AuthAdmin()
  async getTableDetail(@Query() query: any, @AuthUser() admin: Admin) {
    const { id } = query;
    const tableId = Number(id);
    if (admin.table_id && admin.table_id !== tableId) {
      throw new APIException('Permission denied');
    }

    let table = await this.tableRepository.findOne({
      where: { id: tableId },
      relations: ['gameType', 'betOptions', 'liveRooms', 'tableBetOptions', 'tableBetOptions.betOption'],
    });

    if (!table) {
      throw new Error('桌子不存在');
    }

    // 查询是否存在status=1的live room
    const existingLiveRoom = await this.liveRoomRepository.findOne({
      where: {
        table_id: id,
        status: 1,
      },
    });

    // 如果不存在status=1的live room，则创建一个
    if (!existingLiveRoom) {
      const channel = generateRandomLetter(8);
      const liveUrls = await this.liveService.createLive(channel);
      const newLiveRoom = this.liveRoomRepository.create({
        table_id: id,
        name: channel,
        push_url: liveUrls.pushUrl,
        pull_url: liveUrls.pullUrl,
        type: LiveRoomType.TENCENT,
        status: 1,
      });
      await this.liveRoomRepository.save(newLiveRoom);
    }

    table = await this.tableRepository.findOne({
      where: { id: tableId },
      relations: ['gameType', 'betOptions', 'liveRooms', 'tableBetOptions', 'tableBetOptions.betOption'],
    });
    if (table.liveRooms) {
      const licenseUrl = this.configService.tcliveConfig.liveLicenseUrl;
      table.liveRooms = table.liveRooms
        .filter(liveRoom => liveRoom.status === 1)
        .map(room => { room.tc_live_license_url = licenseUrl; return room; });
    }

    return table;
  }

  /**
   * 创建新桌子
   */
  @Post('/tables/create')
  @AuthAdmin()
  async createTable(
    @Body() body: any,
    @AuthUser() admin: Admin,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const { name, gameType, minBet, maxBet, status = 1, isLive = 0, oddsTriggerDiff, autoAdjustOdds = 1 } = body;
    const normalizeAutoAdjustOdds = (value: any) => (Number(value) === 0 ? 0 : 1);

    const table = this.tableRepository.create({
      name,
      game_type_code: gameType,
      min_bet: minBet,
      max_bet: maxBet,
      status,
      odds_trigger_diff: oddsTriggerDiff ?? 5000,
      auto_adjust_odds: normalizeAutoAdjustOdds(autoAdjustOdds),
    });

    await this.tableRepository.save(table);

    await this.ensureTableBetOptions(table.id, table.game_type_code);

    await this.adminLogService.saveLog(
      admin,
      'create_table',
      {
        method: req.method,
        url: req.originalUrl,
        headers: req.headers,
        body: req.body,
        query: req.query,
      },
      clientIp,
    );

    return table;
  }

  /**
   * 更新桌子信息（包括基本信息和状态）
   */
  @Post('/tables/update')
  @AuthAdmin()
  async updateTable(
    @Body() body: any,
    @AuthUser() admin: Admin,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const { id, name, minBet, maxBet, oddsTriggerDiff, autoAdjustOdds } = body;
    const normalizeAutoAdjustOdds = (value: any) => (Number(value) === 0 ? 0 : 1);

    const table = await this.tableRepository.findOne({ where: { id } });
    if (!table) {
      throw new APIException(this.i18n.t('common.errors.table_not_found'));
    }
    if (oddsTriggerDiff !== undefined) {
      table.odds_trigger_diff = oddsTriggerDiff;
    }

    if (name !== undefined) {
      table.name = name;
    }
    if (minBet !== undefined) {
      table.min_bet = minBet;
    }
    if (maxBet !== undefined) {
      table.max_bet = maxBet;
    }
    if (autoAdjustOdds !== undefined) {
      table.auto_adjust_odds = normalizeAutoAdjustOdds(autoAdjustOdds);
    }

    await this.tableRepository.save(table);

    await this.ensureTableBetOptions(table.id, table.game_type_code);


    await this.adminLogService.saveLog(
      admin,
      'update_table',
      {
        method: req.method,
        url: req.originalUrl,
        headers: req.headers,
        body: req.body,
        query: req.query,
      },
      clientIp,
    );

    return table;
  }

  /**
   * 更新桌子状态（包括live room检查和创建）
   */
  @Post('/tables/update-status')
  @AuthAdmin()
  async updateTableStatus(
    @Body() body: any,
    @AuthUser() admin: Admin,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const { id, online_status, status } = body;

    const table = await this.tableRepository.findOne({ where: { id } });
    if (!table) {
      throw new APIException(this.i18n.t('common.errors.table_not_found'));
    }

    // Handle both online_status and status fields
    if (online_status !== undefined) {
      table.online_status = online_status;
    }
    if (status !== undefined) {
      table.status = status;
    }

    const effectiveOnlineStatus = online_status ?? table.online_status;

    // 如果要设置为下线状态（0），检查是否有进行中或未完成的回合
    if (effectiveOnlineStatus === 0) {
      const activeRound = await this.gameRoundRepository.findOne({
        where: {
          table_id: id,
          status: In([GameRoundStatus.WAITING, GameRoundStatus.BETTING, GameRoundStatus.RUNNING]),
        },
      });

      if (activeRound) {
        throw new APIException(this.i18n.t('common.errors.table_has_unfinished_rounds_cannot_offline'));
      }
    }

    await this.tableRepository.save(table);

    await this.adminLogService.saveLog(
      admin,
      'update_table_status',
      {
        method: req.method,
        url: req.originalUrl,
        headers: req.headers,
        body: req.body,
        query: req.query,
      },
      clientIp,
    );

    // 如果状态发生变化，推送WebSocket通知
    this.pubsub.publish(this.tablePubsubKey, {
      userId: 0,
      subscriptionId: `table:${id}`,
      topic: 'table_status_changed',
      data: {
        tableId: id,
        online_status: table.online_status,
        message:
          table.online_status === 0 ? '桌子已下线' :
          '桌子已上线',
      },
    });
  }

  /**
   * 删除桌子（软删除）
   */
  @Post('/tables/delete')
  @AuthAdmin()
  async deleteTable(
    @Body() body: any,
    @AuthUser() admin: Admin,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const { id } = body;

    const table = await this.tableRepository.findOne({ where: { id } });
    if (!table) {
      throw new APIException(this.i18n.t('common.errors.table_not_found'));
    }

    // 检查是否已删除
    if (table.is_deleted === 1) {
      throw new APIException(this.i18n.t('common.errors.table_already_deleted'));
    }

    // 检查是否有进行中的回合
    const activeRound = await this.gameRoundRepository.findOne({
      where: {
        table_id: id,
        status: In([GameRoundStatus.WAITING, GameRoundStatus.BETTING, GameRoundStatus.RUNNING]),
      },
    });

    if (activeRound) {
      throw new APIException(this.i18n.t('common.errors.table_has_unfinished_rounds_cannot_delete'));
    }

    // 软删除：设置is_deleted=1
    table.is_deleted = 1;
    table.status = 0;
    table.ended_at = new Date();
    await this.tableRepository.save(table);

    await this.adminLogService.saveLog(
      admin,
      'delete_table',
      {
        method: req.method,
        url: req.originalUrl,
        headers: req.headers,
        body: req.body,
        query: req.query,
      },
      clientIp,
    );

    // WebSocket推送
    this.pubsub.publish(this.tablePubsubKey, {
      userId: 0,
      subscriptionId: `table:${id}`,
      topic: 'table_status_changed',
      data: {
        tableId: id,
        isLive: false,
        status: 0,
        message: '桌子已删除',
      },
    });

    return {
      success: true,
      message: '桌子已删除',
    };
  }

  /**
   * 更新桌子投注赔率
   */
  @Post('/tables/update-bet-options')
  @AuthAdmin()
  async updateTableBetOptionsEndpoint(
    @Body() body: any,
    @AuthUser() admin: Admin,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const { id, betOptions } = body;
    if (!id || !Array.isArray(betOptions) || betOptions.length === 0) {
      throw new APIException(this.i18n.t('common.errors.bet_data_empty'));
    }

    const table = await this.tableRepository.findOne({ where: { id } });
    if (!table) {
      throw new APIException(this.i18n.t('common.errors.table_not_found'));
    }
    if (table.game_type_code !== GameTypeCode.COCKFIGHT) {
      throw new APIException(this.i18n.t('common.errors.table_bet_options_cockfight_only'));
    }

    await this.ensureTableBetOptions(table.id, table.game_type_code);
    await this.updateTableBetOptions(table.id, betOptions);

    await this.adminLogService.saveLog(
      admin,
      'update_table_bet_options',
      {
        method: req.method,
        url: req.originalUrl,
        headers: req.headers,
        body: req.body,
        query: req.query,
      },
      clientIp,
    );

    return this.tableBetOptionRepository.find({
      where: { table_id: table.id },
      relations: ['betOption'],
    });
  }

  private async ensureTableBetOptions(tableId: number, gameTypeCode: string): Promise<void> {
    if (gameTypeCode !== GameTypeCode.COCKFIGHT) {
      return;
    }
    const count = await this.tableBetOptionRepository.count({ where: { table_id: tableId } });
    if (count > 0) {
      return;
    }
    await this.createDefaultTableBetOptions(tableId, gameTypeCode);
  }

  private async createDefaultTableBetOptions(tableId: number, gameTypeCode: string): Promise<void> {
    const betOptions = await this.betOptionRepository.find({
      where: { game_type_code: gameTypeCode, status: 1 },
      order: { sort_order: 'ASC' },
    });
    if (!betOptions.length) {
      return;
    }
    const entities = betOptions.map(option =>
      this.tableBetOptionRepository.create({
        table_id: tableId,
        bet_option_id: option.id,
        odds: option.odds,
      }),
    );
    await this.tableBetOptionRepository.save(entities);
  }

  private async updateTableBetOptions(
    tableId: number,
    betOptionsPayload: Array<{ betOptionId?: number; bet_option_id?: number; odds?: number }>,
  ): Promise<void> {
    if (!Array.isArray(betOptionsPayload) || betOptionsPayload.length === 0) {
      return;
    }

    const normalized = betOptionsPayload
      .map(payload => {
        const betOptionId = Number(payload.betOptionId ?? payload.bet_option_id);
        const odds = Number(payload.odds);
        if (!Number.isInteger(betOptionId) || Number.isNaN(odds)) {
          return null;
        }
        return { betOptionId, odds };
      })
      .filter(Boolean) as Array<{ betOptionId: number; odds: number }>;

    if (!normalized.length) {
      return;
    }

    const betOptionIds = normalized.map(item => item.betOptionId);
    const existing = await this.tableBetOptionRepository.find({
      where: { table_id: tableId, bet_option_id: In(betOptionIds) },
    });
    const existingMap = new Map(existing.map(item => [item.bet_option_id, item]));

    const entities = normalized.map(({ betOptionId, odds }) => {
      const entity =
        existingMap.get(betOptionId) ??
        this.tableBetOptionRepository.create({
          table_id: tableId,
          bet_option_id: betOptionId,
        });
      entity.odds = odds;
      return entity;
    });

    await this.tableBetOptionRepository.save(entities);
  }

  /**
   * 获取所有回合（带分页和筛选）
   */
  @Get('/rounds')
  @AuthAdmin()
  async getAllRounds(@Query() query: any) {
    const { tableId, status, page = 1, limit = 20 } = query;

    const where: any = { is_deleted: 0 };
    if (tableId) {
      where.table_id = tableId;
    }
    if (status) {
      where.status = status;
    }

    const [rounds, total] = await this.gameRoundRepository.findAndCount({
      where,
      relations: ['table', 'host', 'dealer', 'cockfightResult', 'sicboResult', 'roundBetOptions', 'roundBetOptions.betOption'],
      order: { created_at: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });

    // Include currentRound (active round) so frontend doesn't depend solely on WebSocket
    let currentRound = null;
    if (tableId) {
      currentRound = await this.gameService.getLastActiveRound(Number(tableId));
    }

    return {
      data: rounds,
      currentRound,
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / limit),
    };
  }

  /**
   * 获取回合详情（管理员版，包含所有下注信息）
   */
  @Get('/rounds/detail')
  @AuthAdmin()
  async getRoundDetails(@Query() query: any) {
    const { id } = query;

    const round = await this.gameRoundRepository.findOne({
      where: { id },
      relations: [
        'table',
        'host',
        'dealer',
        'userBets',
        'userBets.user',
        'userBets.betOption',
        'cockfightResult',
        'sicboResult',
        'roundBetOptions',
        'roundBetOptions.betOption',
      ],
    });

    if (!round) {
      throw new Error('回合不存在');
    }

    return round;
  }

  /**
   * Update round video replay URL
   */
  @Post('/rounds/video-url')
  @AuthAdmin()
  async updateRoundVideoUrl(
    @Body() body: any,
    @AuthUser() admin: Admin,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const { id, videoUrl } = body;
    if (!id) {
      throw new APIException(this.i18n.t('common.errors.round_not_found'));
    }

    const round = await this.gameRoundRepository.findOne({ where: { id } });
    if (!round) {
      throw new APIException(this.i18n.t('common.errors.round_not_found'));
    }

    round.video_url = videoUrl || null;
    await this.gameRoundRepository.save(round);

    await this.adminLogService.saveLog(
      admin,
      'update_round_video',
      {
        method: req.method,
        url: req.originalUrl,
        headers: req.headers,
        body: req.body,
        query: req.query,
      },
      clientIp,
    );

    return round;
  }

  /**
   * 创建新游戏回合
   */
  @Post('/rounds/create')
  @AuthAdmin()
  async createRound(
    @Body() body: any,
    @AuthUser() admin: Admin,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const { tableId, hostId, dealerId, gameTypeCode } = body;

    const round = await this.gameService.createGameRound({
      tableId,
      hostId,
      dealerId,
      gameTypeCode,
    });

    const currentRound = await this.gameService.getRoundDetails(round.id);

    await this.adminLogService.saveLog(
      admin,
      'create_game_round',
      {
        method: req.method,
        url: req.originalUrl,
        headers: req.headers,
        body: req.body,
        query: req.query,
      },
      clientIp,
    );

    // WebSocket推送: round_created
    this.pubsub.publish(this.tablePubsubKey, {
      userId: 0,
      subscriptionId: `table:${round.table_id}`,
      topic: 'round_created',
      data: currentRound,
    });

    return round;
  }

  /**
   * 开始下注（开盘）
   */
  @Post('/rounds/start-betting')
  @AuthAdmin()
  async startBetting(
    @Body() body: any,
    @AuthUser() admin: Admin,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const { id, duration = 60 } = body;

    const round = await this.gameService.startBetting(id, duration);

    const currentRound = await this.gameService.getRoundDetails(round.id);

    await this.adminLogService.saveLog(
      admin,
      'start_betting',
      {
        method: req.method,
        url: req.originalUrl,
        headers: req.headers,
        body: req.body,
        query: req.query,
      },
      clientIp,
    );

    // WebSocket推送: betting_started
    this.pubsub.publish(this.tablePubsubKey, {
      userId: 0,
      subscriptionId: `table:${round.table_id}`,
      topic: 'betting_started',
      data: currentRound,
    });

    return round;
  }

  /**
   * 即将停止下注（封盘）
   */
  @Post('/rounds/stop-betting-soon')
  @AuthAdmin()
  async stopBettingSoon(
    @Body() body: any,
    @AuthUser() admin: Admin,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const { id } = body;

    const round = await this.gameService.getRound(id);

    // WebSocket推送: betting_stopped
    this.pubsub.publish(this.tablePubsubKey, {
      userId: 0,
      subscriptionId: `table:${round.table_id}`,
      topic: 'betting_stopped_soon',
      data: null,
    });

    return round;
  }

  /**
   * 停止下注（封盘）
   */
  @Post('/rounds/stop-betting')
  @AuthAdmin()
  async stopBetting(
    @Body() body: any,
    @AuthUser() admin: Admin,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const { id } = body;

    const round = await this.gameService.stopBetting(id);

    const currentRound = await this.gameService.getRoundDetails(round.id);

    await this.adminLogService.saveLog(
      admin,
      'stop_betting',
      {
        method: req.method,
        url: req.originalUrl,
        headers: req.headers,
        body: req.body,
        query: req.query,
      },
      clientIp,
    );

    // WebSocket推送: betting_stopped
    this.pubsub.publish(this.tablePubsubKey, {
      userId: 0,
      subscriptionId: `table:${round.table_id}`,
      topic: 'betting_stopped',
      data: currentRound,
    });

    return round;
  }

  /**
   * 暂停下注
   */
  @Post('/rounds/pause')
  @AuthAdmin()
  async pauseRound(
    @Body() body: any,
    @AuthUser() admin: Admin,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const { id } = body;

    const round = await this.gameService.pauseRound(id);

    await this.adminLogService.saveLog(
      admin,
      'pause_round',
      {
        method: req.method,
        url: req.originalUrl,
        headers: req.headers,
        body: req.body,
        query: req.query,
      },
      clientIp,
    );

    this.pubsub.publish(this.tablePubsubKey, {
      userId: 0,
      subscriptionId: `table:${round.table_id}`,
      topic: 'round_pause',
      data: {
        roundId: round.id,
        tableId: round.table_id,
        isPaused: true,
      },
    });

    return round;
  }

  /**
   * 恢复下注
   */
  @Post('/rounds/resume')
  @AuthAdmin()
  async resumeRound(
    @Body() body: any,
    @AuthUser() admin: Admin,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const { id } = body;

    const round = await this.gameService.resumeRound(id);

    await this.adminLogService.saveLog(
      admin,
      'resume_round',
      {
        method: req.method,
        url: req.originalUrl,
        headers: req.headers,
        body: req.body,
        query: req.query,
      },
      clientIp,
    );

    this.pubsub.publish(this.tablePubsubKey, {
      userId: 0,
      subscriptionId: `table:${round.table_id}`,
      topic: 'round_pause',
      data: {
        roundId: round.id,
        tableId: round.table_id,
        isPaused: false,
      },
    });

    return round;
  }

  /**
   * 设置斗鸡游戏结果
   */
  @Post('/rounds/cockfight-result')
  @AuthAdmin()
  async setCockfightResult(
    @Body() body: any,
    @AuthUser() admin: Admin,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const { roundId, winner } = body;

    const result = await this.gameService.setCockfightResult({
      roundId,
      winner,
    });

    // 获取回合信息
    const currentRound = await this.gameService.getRoundDetails(roundId);

    await this.adminLogService.saveLog(
      admin,
      'set_cockfight_result',
      {
        method: req.method,
        url: req.originalUrl,
        headers: req.headers,
        body: req.body,
        query: req.query,
      },
      clientIp,
    );

    // WebSocket推送: game_result
    this.pubsub.publish(this.tablePubsubKey, {
      userId: 0,
      subscriptionId: `table:${currentRound.table_id}`,
      topic: 'game_result',
      data: currentRound,
    });

    return result;
  }

  /**
   * 设置骰宝游戏结果
   */
  @Post('/rounds/sicbo-result')
  @AuthAdmin()
  async setSicboResult(
    @Body() body: any,
    @AuthUser() admin: Admin,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const { roundId, dice1, dice2, dice3 } = body;

    const result = await this.gameService.setSicboResult({
      roundId,
      dice1,
      dice2,
      dice3,
    });

    // 获取回合信息
    const currentRound = await this.gameService.getRoundDetails(roundId);

    await this.adminLogService.saveLog(
      admin,
      'set_sicbo_result',
      {
        method: req.method,
        url: req.originalUrl,
        headers: req.headers,
        body: req.body,
        query: req.query,
      },
      clientIp,
    );

    // WebSocket推送: game_result
    this.pubsub.publish(this.tablePubsubKey, {
      userId: 0,
      subscriptionId: `table:${currentRound.table_id}`,
      topic: 'game_result',
      data: currentRound,
    });

    return result;
  }


  /**
   * 取消回合
   */
  @Post('/rounds/cancel')
  @AuthAdmin()
  async cancelRound(
    @Body() body: any,
    @AuthUser() admin: Admin,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const { id, reason } = body;

    const round = await this.gameService.getRoundDetails(id);

    await this.gameService.cancelRound(id, reason);

    await this.adminLogService.saveLog(
      admin,
      'cancel_round',
      {
        method: req.method,
        url: req.originalUrl,
        headers: req.headers,
        body: req.body,
        query: req.query,
      },
      clientIp,
    );

    // WebSocket推送: round_cancelled (桌子频道)
    this.pubsub.publish(this.tablePubsubKey, {
      userId: 0,
      subscriptionId: `table:${round.table_id}`,
      topic: 'round_cancelled',
      data: round,
    });

    return {
      success: true,
      roundId: round.id,
    };
  }

  /**
   * 逻辑删除回合
   */
  @Post('/rounds/delete')
  @AuthAdmin()
  async deleteRound(
    @Body() body: any,
    @AuthUser() admin: Admin,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const { id } = body;

    const round = await this.gameRoundRepository.findOne({ where: { id } });
    if (!round) {
      throw new APIException(this.i18n.t('common.errors.round_not_found'));
    }

    if (round.is_deleted === 1) {
      throw new APIException(this.i18n.t('common.errors.round_already_deleted'));
    }

    if (![GameRoundStatus.FINISHED, GameRoundStatus.CANCELLED].includes(round.status)) {
      throw new APIException(this.i18n.t('common.errors.round_status_cannot_delete'));
    }

    round.is_deleted = 1;
    await this.gameRoundRepository.save(round);

    await this.adminLogService.saveLog(
      admin,
      'delete_round',
      {
        method: req.method,
        url: req.originalUrl,
        headers: req.headers,
        body: req.body,
        query: req.query,
      },
      clientIp,
    );

    // WebSocket推送: delete_round (桌子频道)
    this.pubsub.publish(this.tablePubsubKey, {
      userId: 0,
      subscriptionId: `table:${round.table_id}`,
      topic: 'delete_round',
      data: {
        roundId: round.id,
      },
    });

    return {
      success: true,
      roundId: round.id,
    };
  }

  /**
   * 获取回合的投注选项（含自定义赔率）
   */
  @Get('/rounds/:id/bet-options')
  @AuthAdmin()
  async getRoundBetOptions(@Param('id') id: number) {
    return await this.gameService.getBetOptionsForRound(id);
  }

  /**
   * 更新回合的投注选项赔率
   */
  @Post('/rounds/:id/bet-options')
  @AuthAdmin()
  async updateRoundBetOptions(
    @Param('id') id: number,
    @Body() body: any,
    @AuthUser() admin: Admin,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const { updates } = body; // updates: [{ betOptionId: 1, odds: 1.98 }, ...]

    const results = await this.gameService.updateRoundBetOptions(id, updates);

    // 获取回合信息
    const currentRound = await this.gameService.getRoundDetails(id);

    await this.adminLogService.saveLog(
      admin,
      'update_round_odds',
      {
        method: req.method,
        url: req.originalUrl,
        headers: req.headers,
        body: req.body,
        query: req.query,
      },
      clientIp,
    );

    // WebSocket推送: odds_updated
    this.pubsub.publish(this.tablePubsubKey, {
      userId: 0,
      subscriptionId: `table:${currentRound.table_id}`,
      topic: 'odds_updated',
      data: currentRound,
    });

    return results;
  }

  /**
   * 强制修改回合状态（危险操作，仅用于异常处理）
   */
  @Post('/rounds/force-status')
  @AuthAdmin()
  async forceChangeStatus(
    @Body() body: any,
    @AuthUser() admin: Admin,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const { id, status } = body;

    const round = await this.gameRoundRepository.findOne({ where: { id } });
    if (!round) {
      throw new APIException(this.i18n.t('common.errors.round_not_found'));
    }

    const oldStatus = round.status;
    round.status = status as any;
    await this.gameRoundRepository.save(round);

    await this.adminLogService.saveLog(
      admin,
      'force_change_round_status',
      {
        method: req.method,
        url: req.originalUrl,
        headers: req.headers,
        body: req.body,
        query: req.query,
      },
      clientIp,
    );

    return {
      success: true,
      roundId: id,
      oldStatus,
      newStatus: status,
      warning: '这是危险操作，请确保你知道自己在做什么',
    };
  }

  /**
   * 获取下注统计
   */
  @Get('/rounds/bet-stats')
  @AuthAdmin()
  async getBetStats(@Query() query: any) {
    const { id } = query;

    const round = await this.gameRoundRepository.findOne({
      where: { id },
      relations: [
        'userBets',
        'userBets.user',
        'userBets.betOption',
        'roundBetOptions',
        'roundBetOptions.betOption',
      ],
    });

    if (!round) {
      throw new APIException(this.i18n.t('common.errors.round_not_found'));
    }

    const isCockfight = round.game_type_code === 'cockfight';
    const isSicbo = round.game_type_code === 'sicbo';

    const cockfightStats = isCockfight
      ? {
          meronAmount: 0,
          walaAmount: 0,
          bddAmount: 0,
          meronWalaDifference: 0,
        }
      : null;
    const cockfightCompanyPnL = isCockfight
      ? {
          meron: 0,
          wala: 0,
        }
      : null;

    const sicboStats = isSicbo
      ? {
          bigAmount: 0,
          smallAmount: 0,
          oddAmount: 0,
          evenAmount: 0,
          bigSmallDifference: 0,
          oddEvenDifference: 0,
        }
      : null;

    // 按下注选项统计
    const statsByOption: Record<
      number,
      { optionName: string; totalAmount: number; betCount: number; betUserCount: number; bets: any[] }
    > = {};

    if (round.userBets) {
      for (const bet of round.userBets) {
        const optionId = bet.bet_option_id;
        if (!statsByOption[optionId]) {
          statsByOption[optionId] = {
            optionName: bet.betOption?.name || `Option${optionId}`,
            totalAmount: 0,
            betCount: 0,
            betUserCount: 0,
            bets: [],
          };
        }
        const betAmount = Number(bet.bet_amount) || 0;
        statsByOption[optionId].totalAmount += betAmount;
        statsByOption[optionId].betCount += 1;
        statsByOption[optionId].bets.push({
          userId: bet.user_id,
          betAmount: bet.bet_amount,
          status: bet.status,
        });

        if ((cockfightStats || cockfightCompanyPnL) && bet.betOption?.bet_type === 'winner') {
          const betValue = bet.betOption.bet_value;
          if (cockfightStats) {
            switch (betValue) {
              case 'meron':
                cockfightStats.meronAmount += betAmount;
                break;
              case 'wala':
                cockfightStats.walaAmount += betAmount;
                break;
              case 'bdd':
                cockfightStats.bddAmount += betAmount;
                break;
            }
          }

          if (cockfightCompanyPnL) {
            const potentialWin = Number(bet.potential_win) || 0;
            const potentialLoss = Number(bet.potential_loss) || 0;
            switch (betValue) {
              case 'meron':
                cockfightCompanyPnL.meron -= potentialWin;
                cockfightCompanyPnL.wala += potentialLoss;
                break;
              case 'wala':
                cockfightCompanyPnL.wala -= potentialWin;
                cockfightCompanyPnL.meron += potentialLoss;
                break;
              case 'bdd':
                cockfightCompanyPnL.meron += potentialLoss;
                cockfightCompanyPnL.wala += potentialLoss;
                break;
            }
          }
        }

        if (sicboStats && bet.betOption) {
          if (bet.betOption.bet_type === 'big_small') {
            if (bet.betOption.bet_value === 'big') {
              sicboStats.bigAmount += betAmount;
            } else if (bet.betOption.bet_value === 'small') {
              sicboStats.smallAmount += betAmount;
            }
          } else if (bet.betOption.bet_type === 'odd_even') {
            if (bet.betOption.bet_value === 'odd') {
              sicboStats.oddAmount += betAmount;
            } else if (bet.betOption.bet_value === 'even') {
              sicboStats.evenAmount += betAmount;
            }
          }
        }
      }
    }

    // 计算每个选项的去重用户数
    for (const optionId in statsByOption) {
      const uniqueUsers = new Set(
        statsByOption[optionId].bets.map(bet => bet.userId)
      );
      statsByOption[optionId].betUserCount = uniqueUsers.size;
    }

    // 计算总赢/输金额和去重用户数
    const uniqueUserIds = new Set<number>();

    for (const bet of round.userBets) {
      uniqueUserIds.add(bet.user_id);
    }

    if (cockfightStats) {
      cockfightStats.meronWalaDifference = cockfightStats.meronAmount - cockfightStats.walaAmount;
    }

    if (sicboStats) {
      sicboStats.bigSmallDifference = sicboStats.bigAmount - sicboStats.smallAmount;
      sicboStats.oddEvenDifference = sicboStats.oddAmount - sicboStats.evenAmount;
    }

    return {
      round,
      roundId: round.id,
      roundNumber: round.round_number,
      status: round.status,
      totalBetAmount: round.total_bet_amount,
      totalBets: round.userBets?.length || 0,
      totalBetUsers: uniqueUserIds.size,
      statsByOption,
      cockfightStats,
      cockfightCompanyPnL,
      sicboStats,
    };
  }

  /**
   * 获取投注用户列表
   */
  @Get('/rounds/bet-users')
  @AuthAdmin()
  async getBetUsers(@Query() query: any) {
    const { id } = query;

    const round = await this.gameRoundRepository.findOne({
      where: { id },
      relations: ['userBets', 'userBets.user', 'userBets.betOption'],
    });

    if (!round) {
      throw new APIException(this.i18n.t('common.errors.round_not_found'));
    }

    // 获取所有投注用户，按id倒序
    const users = (round.userBets || [])
      .sort((a, b) => b.id - a.id)
      .map(bet => ({
        betId: bet.id,
        userId: bet.user_id,
        username: bet.user?.username,
        betOptionId: bet.bet_option_id,
        betOptionName: bet.betOption?.name,
        betAmount: bet.bet_amount,
        odds: bet.odds,
        potentialWin: bet.potential_win,
        status: bet.status,
        winAmount: bet.actual_win,
        createdAt: bet.created_at,
      }));

    return {
      roundId: round.id,
      roundNumber: round.round_number,
      totalBets: users.length,
      users,
    };
  }

  /**
   * 管理下注选项
   */
  @Get('/bet-options')
  @AuthAdmin()
  async getAllBetOptions(@Query() query: any) {
    const { gameType } = query;

    const where: any = {};
    if (gameType) {
      where.game_type_code = gameType;
    }
    return await this.betOptionRepository.find({
      where,
      order: { game_type_code: 'ASC', sort_order: 'ASC' },
    });
  }

  /**
   * 更新下注选项状态
   */
  @Post('/bet-options/update-status')
  @AuthAdmin()
  async updateBetOptionStatus(
    @Body() body: any,
    @AuthUser() admin: Admin,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const { id, status } = body;

    const betOption = await this.betOptionRepository.findOne({ where: { id } });
    if (!betOption) {
      throw new APIException(this.i18n.t('common.errors.bet_option_not_found'));
    }

    betOption.status = status;
    await this.betOptionRepository.save(betOption);

    await this.adminLogService.saveLog(
      admin,
      'update_bet_option_status',
      {
        method: req.method,
        url: req.originalUrl,
        headers: req.headers,
        body: req.body,
        query: req.query,
      },
      clientIp,
    );

    return betOption;
  }

  /**
   * 更新下注选项赔率
   */
  @Post('/bet-options/update-odds')
  @AuthAdmin()
  async updateBetOptionOdds(
    @Body() body: any,
    @AuthUser() admin: Admin,
    @Request() req: any,
    @IpAddress() clientIp: string,
  ) {
    const { id, odds } = body;

    const betOption = await this.betOptionRepository.findOne({ where: { id } });
    if (!betOption) {
      throw new APIException(this.i18n.t('common.errors.bet_option_not_found'));
    }

    betOption.odds = odds;
    await this.betOptionRepository.save(betOption);

    await this.adminLogService.saveLog(
      admin,
      'update_bet_option_odds',
      {
        method: req.method,
        url: req.originalUrl,
        headers: req.headers,
        body: req.body,
        query: req.query,
      },
      clientIp,
    );

    return betOption;
  }

  /**
   * 获取用户下注列表
   */
  @Get('/user-bets')
  @AuthAdmin()
  async getUserBets(@Query() query: any) {
    const { userId, tableName, roundNumber, roundId, status, page = 1, limit = 10 } = query;

    const qb = this.userBetRepository
      .createQueryBuilder('bet')
      .leftJoinAndSelect('bet.user', 'user')
      .leftJoinAndSelect('bet.table', 'table')
      .leftJoinAndSelect('bet.round', 'round')
      .leftJoinAndSelect('bet.betOption', 'betOption')
      .orderBy('bet.id', 'DESC');

    if (userId) {
      qb.andWhere('bet.user_id = :userId', { userId });
    }

    if (tableName) {
      qb.andWhere('table.name LIKE :tableName', { tableName: `%${tableName}%` });
    }

    if (roundNumber) {
      qb.andWhere('round.round_number = :roundNumber', { roundNumber });
    }

    if (roundId) {
      qb.andWhere('bet.round_id = :roundId', { roundId });
    }

    if (status) {
      qb.andWhere('bet.status = :status', { status });
    }

    qb.skip((page - 1) * limit).take(limit);

    const [bets, total] = await qb.getManyAndCount();

    return {
      data: bets,
      total,
      page: Number(page),
      limit: Number(limit),
      totalPages: Math.ceil(total / limit),
    };
  }

  /**
   * 获取结果调整列表
   */
  @Get('/result-adjustments')
  @AuthAdmin()
  async getResultAdjustments(@Query() query: any) {
    const { page = 1, limit = 5, tableId, roundNumber, status } = query;
    const skip = (Number(page) - 1) * Number(limit);

    const qb = this.roundResultAdjustmentRepository.createQueryBuilder('adj')
      .leftJoinAndSelect('adj.round', 'round')
      .orderBy('adj.created_at', 'DESC')
      .skip(skip)
      .take(Number(limit));

    if (tableId) {
      qb.andWhere('round.table_id = :tableId', { tableId: Number(tableId) });
    }
    if (roundNumber) {
      qb.andWhere('round.round_number = :roundNumber', { roundNumber });
    }
    if (status) {
      qb.andWhere('adj.status = :status', { status });
    }

    const [data, total] = await qb.getManyAndCount();

    return { data, total };
  }
}
