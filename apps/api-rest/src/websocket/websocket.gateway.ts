import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, WebSocket } from 'ws';
import { Logger, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PubSubService } from 'src/pubsub/pubsub.service';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Table } from 'src/models/Table';
import { UserWallet } from 'src/models/UserWallet';
import { User } from 'src/models/User';
import { BetOption } from 'src/models/BetOption';
import { GameService } from 'src/services/game.service';
import { GameRound } from 'src/models/GameRound';
import { GameTypeCode } from 'src/constants/GameTypeCode';
import { UserBet } from 'src/models/UserBet';
import { I18nService, I18nContext } from 'nestjs-i18n';
import { Admin } from 'src/models/Admin';
import { ApiConfigService } from 'src/shared/api-config.service';
import os from 'os';

interface WebsocketMessage {
  type: string;
  topic?: string;
  data?: any;
  msg?: string;
}

interface ClientSubscription {
  client: WebSocket;
  userId: number;                    // 用户ID（登录后设置，默认0表示未登录）
  subscriptions: Set<string>;        // 订阅的ID集合，如 ["table:1", "user:456"]
  authenticated: boolean;            // 是否已认证
  username?: string;                 // 用户名
  lang: string;                      // 语言设置（从连接参数获取）
}

const SubscriptionTopics = [
  'table',           // 游戏桌子
  'table_control',   // 管理员控制
  'user'             // 用户个人
];

@WebSocketGateway()
export class WebsocketGateway
  implements OnGatewayConnection, OnGatewayDisconnect, OnModuleInit, OnModuleDestroy
{
  @WebSocketServer()
  server: Server;

  private readonly tablePubsubKey = 'websocket:table';
  private readonly logger = new Logger(WebsocketGateway.name);
  private clients: Map<string, ClientSubscription> = new Map();
  private instanceId: string;
  private userChannel: string;
  private heartbeatTimer: NodeJS.Timeout | null = null;
  private readonly heartbeatInterval = 5000;

  constructor(
    private readonly pubsub: PubSubService,
    private readonly jwtService: JwtService,
    private readonly gameService: GameService,
    private readonly i18n: I18nService,
    private readonly configService: ApiConfigService,
    @InjectRepository(Table)
    private readonly tableRepository: Repository<Table>,
    @InjectRepository(UserWallet)
    private readonly userWalletRepository: Repository<UserWallet>,
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(BetOption)
    private readonly betOptionRepository: Repository<BetOption>,
    @InjectRepository(GameRound)
    private readonly gameRoundRepository: Repository<GameRound>,
    @InjectRepository(UserBet)
    private readonly userBetRepository: Repository<UserBet>,
    @InjectRepository(Admin)
    private readonly adminRepository: Repository<Admin>,
  ) {
    this.instanceId = this.resolveInstanceId();
    this.userChannel = this.pubsub.getUserChannel(this.instanceId);
    this.logger.debug(
      `[constructor] Initialized instanceId=${this.instanceId}, userChannel=${this.userChannel}`,
    );
  }

  private resolveInstanceId(): string {
    return (
      process.env.INSTANCE_ID ||
      process.env.pm_id ||
      `${os.hostname()}-${process.pid}`
    );
  }

  private startHeartbeat() {
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer);
    }

    this.heartbeatTimer = setInterval(() => {
      this.pubsub
        .refreshInstanceHeartbeat(this.instanceId)
        .catch((error) => {
          this.logger.error(
            `[startHeartbeat] Heartbeat refresh failed for instance ${this.instanceId}`,
            error instanceof Error ? error.stack : error,
          );
        });
    }, this.heartbeatInterval);
  }

  private stopHeartbeat() {
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
  }

  async onModuleInit() {
    this.logger.debug('[onModuleInit] 开始订阅 Redis PubSub');
    await this.pubsub.resetInstanceOnlineUsers(this.instanceId);
    await this.pubsub.refreshInstanceHeartbeat(this.instanceId);
    this.startHeartbeat();

    const handleMessage = (channel: string) => (msg: any) => {
      this.logger.debug(`[PubSub Callback][${channel}] 收到消息: ${JSON.stringify(msg)}`);
      this.broadcastToSubscribers(msg.userId, msg.subscriptionId, msg.topic, msg.data);
    };

    await Promise.all([
      this.pubsub.subscribe(this.tablePubsubKey, handleMessage(this.tablePubsubKey)),
      this.pubsub.subscribe(this.userChannel, handleMessage(this.userChannel)),
    ]);
    this.logger.debug('[onModuleInit] Redis PubSub 订阅完成');
  }

  async onModuleDestroy() {
    this.stopHeartbeat();
    await this.pubsub.resetInstanceOnlineUsers(this.instanceId);
  }

  handleConnection(client: WebSocket, ...args: any[]) {
    // 从请求中提取语言参数
    const request = args[0];
    const url = request?.url || '';
    const urlParams = new URLSearchParams(url.split('?')[1] || '');
    const lang = urlParams.get('lang') || 'en-US'; // 默认语言为 en-US

    const clientId = this.generateClientId();
    this.clients.set(clientId, {
      client,
      userId: 0,
      subscriptions: new Set(),
      authenticated: false,
      lang,
    });

    this.logger.debug(`Client connected: ${clientId}, lang: ${lang}`);

    this.handleMessage(client);

    // Send welcome message
    this.sendToClient(client, {
      type: 'connected',
      data: {
        clientId,
        lang,
        message: 'Connected to WebSocket server',
      },
    });
  }

  handleMessage(client: WebSocket) {
    client.on('message', (rawData) => {
      try {
        const message = JSON.parse(rawData.toString()) as WebsocketMessage;
        const { type } = message;

        // 检查认证（除了login和ping外，其他操作都需要认证）
        const clientId = this.findClientId(client);
        const clientSubscription = this.clients.get(clientId);

        const whietlist = ['login','admin_login','ping','unsubscribe'];
        if (!clientSubscription.authenticated && !whietlist.includes(type)) {
          this.sendError(client, 'NOT_AUTHENTICATED', 'common.websocket.not_authenticated', type);
          return;
        }

        switch (type) {
          case 'login':
            this.handleLogin(client, message);
            break;
          case 'admin_login':
            this.handleAdminLogin(client, message);
            break;
          case 'subscribe':
            this.handleSubscribe(client, message);
            break;
          case 'unsubscribe':
            this.handleUnsubscribe(client, message);
            break;
          case 'ping':
            this.handlePing(client, message);
            break;
          case 'place_bet':
            this.handlePlaceBet(client, message);
            break;
          case 'admin_create_round':
          case 'admin_start_betting':
          case 'admin_stop_betting':
          case 'admin_stop_betting_soon':
          case 'admin_extend_betting_time':
          case 'admin_pause_round':
          case 'admin_resume_round':
          case 'admin_set_cockfight_result':
          case 'admin_set_sicbo_result':
          case 'admin_cancel_round':
          case 'admin_update_round_bet_options':
            this.handleAdminAction(client, message);
            break;
          default:
            this.sendError(client, 'UNKNOWN_MESSAGE_TYPE', 'common.websocket.unknown_message_type', type);
            break;
        }
      } catch (err) {
        this.logger.error('Invalid message format', err);
        this.sendError(client, 'INVALID_MESSAGE_FORMAT', 'common.websocket.invalid_message_format');
      }
    });
  }

  async handleDisconnect(client: WebSocket) {
    const clientId = this.findClientId(client);
    if (clientId) {
      const clientSubscription = this.clients.get(clientId);
      if (clientSubscription?.authenticated && clientSubscription.userId) {
        try {
          await this.pubsub.unregisterUserSession(
            clientSubscription.userId,
            this.instanceId,
            clientId,
          );
        } catch (error) {
          this.logger.error(
            `[handleDisconnect] unregisterUserSession error for user ${clientSubscription.userId}, client ${clientId}`,
            error instanceof Error ? error.stack : error,
          );
        }
      }
      this.logger.debug(`Client disconnected: ${clientId}, userId: ${clientSubscription?.userId || 0}`);
      this.clients.delete(clientId);
    }
  }

  /**
   * 处理登录认证
   */
  async handleLogin(client: WebSocket, message: WebsocketMessage) {
    try {
      const { token } = message.data;

      if (!token) {
        this.sendError(client, 'INVALID_TOKEN', 'common.websocket.invalid_token', 'login');
        return;
      }

      // 验证JWT token
      let payload: any;
      try {
        payload = this.jwtService.verify(token);
      } catch (err) {
        this.sendError(client, 'INVALID_TOKEN', 'common.websocket.token_expired', 'login');
        return;
      }

      const userId = payload.id || payload.userId || payload.sub;

      if (!userId) {
        this.sendError(client, 'INVALID_TOKEN', 'common.websocket.token_missing_user_id', 'login');
        return;
      }

      // 查询用户信息
      const user = await this.userRepository.findOne({
        where: { id: userId }
      });

      if (!user) {
        this.sendError(client, 'USER_NOT_FOUND', 'common.websocket.user_not_found', 'login');
        return;
      }

      // 查询用户余额
      const wallet = await this.userWalletRepository.findOne({
        where: { user_id: userId }
      });

      // 更新客户端信息
      const clientId = this.findClientId(client);
      if (!clientId) {
        this.logger.error('Login error: 未找到客户端ID');
        this.sendError(client, 'CLIENT_NOT_FOUND', 'common.websocket.client_not_found', 'login');
        return;
      }

      const clientSubscription = this.clients.get(clientId);
      if (!clientSubscription) {
        this.logger.error(`Login error: 未找到客户端订阅信息, clientId=${clientId}`);
        this.sendError(client, 'CLIENT_NOT_FOUND', 'common.websocket.client_not_found', 'login');
        return;
      }

      clientSubscription.userId = userId;
      clientSubscription.authenticated = true;
      clientSubscription.username = user.username;

      // 自动订阅用户个人频道
      const userSubscriptionId = `user:${userId}`;
      clientSubscription.subscriptions.add(userSubscriptionId);

      await this.pubsub.registerUserSession(userId, this.instanceId, clientId);

      this.logger.debug(`User logged in: ${user.username} (${userId}), clientId: ${clientId}`);

      // 发送登录成功响应
      this.sendToClient(client, {
        type: 'login_success',
        subscriptionId: userSubscriptionId,
        data: {
          userId,
          username: user.username,
          balance: wallet ? wallet.balance : 0,
          frozenBalance: wallet ? wallet.frozen_balance : 0,
        },
      });
    } catch (err) {
      this.logger.error('Login error:', err);
      this.sendError(client, 'LOGIN_ERROR', 'common.websocket.login_error', 'login');
    }
  }

  /**
   * 处理管理员登录认证
   */
  async handleAdminLogin(client: WebSocket, message: WebsocketMessage) {
    try {
      const { token } = message.data;

      if (!token) {
        this.sendError(client, 'INVALID_TOKEN', 'common.websocket.invalid_token', 'admin_login');
        return;
      }

      let payload: any;
      try {
        payload = this.jwtService.verify(token);
      } catch (err) {
        this.sendError(client, 'INVALID_TOKEN', 'common.websocket.token_expired', 'admin_login');
        return;
      }

      const adminId = payload.id || payload.userId || payload.sub;

      if (!adminId) {
        this.sendError(client, 'INVALID_TOKEN', 'common.websocket.token_missing_user_id', 'admin_login');
        return;
      }

      const admin = await this.adminRepository.findOne({
        where: { id: adminId }
      });

      if (!admin) {
        this.sendError(client, 'USER_NOT_FOUND', 'common.websocket.user_not_found', 'admin_login');
        return;
      }

      const clientId = this.findClientId(client);
      if (!clientId) {
        this.sendError(client, 'CLIENT_NOT_FOUND', 'common.websocket.client_not_found', 'admin_login');
        return;
      }

      const clientSubscription = this.clients.get(clientId);
      if (!clientSubscription) {
        this.sendError(client, 'CLIENT_NOT_FOUND', 'common.websocket.client_not_found', 'admin_login');
        return;
      }

      clientSubscription.userId = adminId;
      clientSubscription.authenticated = true;
      clientSubscription.username = admin.username;

      this.logger.debug(`Admin logged in: ${admin.username} (${adminId}), clientId: ${clientId}`);

      this.sendToClient(client, {
        type: 'admin_login_success',
        data: {
          userId: adminId,
          username: admin.username,
        },
      });
    } catch (err) {
      this.logger.error('Admin login error:', err);
      this.sendError(client, 'LOGIN_ERROR', 'common.websocket.login_error', 'admin_login');
    }
  }

  /**
   * 处理管理员游戏操作
   */
  async handleAdminAction(client: WebSocket, message: WebsocketMessage) {
    const clientId = this.findClientId(client);
    const clientSubscription = this.clients.get(clientId);
    const { type, data } = message;

    try {
      let result: any;
      let tableId: number;

      switch (type) {
        case 'admin_create_round': {
          const round = await this.gameService.createGameRound({
            tableId: data.tableId,
            gameTypeCode: data.gameTypeCode,
          });
          tableId = data.tableId;
          result = round;

          // Sicbo auto-starts betting on creation, notify users betting is open
          if (data.gameTypeCode === GameTypeCode.SICBO) {
            this.pubsub.publish(this.tablePubsubKey, {
              userId: 0,
              subscriptionId: `table:${tableId}`,
              topic: 'betting_started',
              data: round,
            });
          }
          break;
        }
        case 'admin_start_betting': {
          const round = await this.gameService.startBetting(data.id, data.duration);
          tableId = round.table_id;
          result = round;
          break;
        }
        case 'admin_stop_betting': {
          const round = await this.gameService.stopBetting(data.id);
          tableId = round.table_id;
          result = round;
          break;
        }
        case 'admin_stop_betting_soon': {
          // Broadcast stop betting soon notification
          const stopSoonRound = await this.gameRoundRepository.findOne({ where: { id: data.id } });
          if (stopSoonRound) {
            tableId = stopSoonRound.table_id;
            this.pubsub.publish(this.tablePubsubKey, {
              userId: 0,
              subscriptionId: `table:${tableId}`,
              topic: 'stop_betting_soon',
              data: { roundId: data.id },
            });
          }
          result = { success: true };
          break;
        }
        case 'admin_extend_betting_time': {
          const extendRound = await this.gameRoundRepository.findOne({ where: { id: data.id } });
          if (extendRound) {
            tableId = extendRound.table_id;
            this.pubsub.publish(this.tablePubsubKey, {
              userId: 0,
              subscriptionId: `table:${tableId}`,
              topic: 'extend_betting_time',
              data: { roundId: data.id, duration: data.duration },
            });
          }
          result = { success: true };
          break;
        }
        case 'admin_pause_round': {
          const round = await this.gameService.pauseRound(data.id);
          tableId = round.table_id;
          result = round;
          break;
        }
        case 'admin_resume_round': {
          const round = await this.gameService.resumeRound(data.id);
          tableId = round.table_id;
          result = round;
          break;
        }
        case 'admin_set_cockfight_result': {
          const cfResult = await this.gameService.setCockfightResult(data);
          const cfRound = await this.gameRoundRepository.findOne({ where: { id: data.roundId } });
          tableId = cfRound?.table_id;
          result = { ...cfRound, cockfightResult: cfResult };
          break;
        }
        case 'admin_set_sicbo_result': {
          const sbResult = await this.gameService.setSicboResult(data);
          const sbRound = await this.gameRoundRepository.findOne({ where: { id: data.roundId } });
          tableId = sbRound?.table_id;
          result = { ...sbRound, sicboResult: sbResult };
          break;
        }
        case 'admin_cancel_round': {
          await this.gameService.cancelRound(data.id, data.reason);
          const cancelRound = await this.gameRoundRepository.findOne({ where: { id: data.id } });
          tableId = cancelRound?.table_id;
          result = { success: true };
          break;
        }
        case 'admin_update_round_bet_options': {
          result = await this.gameService.updateRoundBetOptions(data.roundId, data.updates);
          const optRound = await this.gameRoundRepository.findOne({ where: { id: data.roundId } });
          tableId = optRound?.table_id;
          break;
        }
      }

      // Send success response to admin
      this.sendToClient(client, {
        type: `${type}_success`,
        data: result,
      });

      // Broadcast to table_control subscribers (admin)
      if (tableId) {
        this.broadcastToSubscribers(0, `table_control:${tableId}`, `${type}_success`, result);

        // Broadcast to table subscribers (user UI) for actions that affect game state
        const userTopicMap: Record<string, string> = {
          'admin_create_round': 'round_created',
          'admin_start_betting': 'betting_started',
          'admin_stop_betting': 'betting_stopped',
          'admin_pause_round': 'round_pause',
          'admin_resume_round': 'round_pause',
          'admin_set_cockfight_result': 'game_result',
          'admin_set_sicbo_result': 'game_result',
          'admin_cancel_round': 'round_cancelled',
        };
        const userTopic = userTopicMap[type];
        if (userTopic) {
          this.pubsub.publish(this.tablePubsubKey, {
            userId: 0,
            subscriptionId: `table:${tableId}`,
            topic: userTopic,
            data: result,
          });
        }
      }

    } catch (err) {
      this.logger.error(`Admin action ${type} error:`, err);
      this.sendToClient(client, {
        type: 'error',
        data: {
          code: 'ADMIN_ACTION_ERROR',
          message: err.message || 'Operation failed',
          requestType: type,
        },
      });
    }
  }

  /**
   * 处理订阅桌子
   */
  async handleSubscribe(client: WebSocket, message: WebsocketMessage) {
    const clientId = this.findClientId(client);
    if (!clientId) {
      this.sendError(client, 'CLIENT_NOT_FOUND', 'common.websocket.client_not_found', 'subscribe');
      return;
    }

    const { topic, data } = message;

    if (topic !== 'table' && topic !== 'table_control') {
      this.sendError(client, 'INVALID_TOPIC', 'common.websocket.invalid_topic', 'subscribe');
      return;
    }

    const { tableId } = data;

    if (!tableId) {
      this.sendError(client, 'MISSING_TABLE_ID', 'common.websocket.missing_table_id', 'subscribe');
      return;
    }

    const subscriptionId = `${topic}:${tableId}`;

    // 检查是否已订阅
    const clientSubscription = this.clients.get(clientId);
    if (clientSubscription.subscriptions.has(subscriptionId)) {
      this.sendError(client, 'ALREADY_SUBSCRIBED', 'common.websocket.already_subscribed', 'subscribe');
      return;
    }

    // 查询桌子信息
    try {
      const table = await this.tableRepository.findOne({
        where: { id: tableId },
        relations: ['betOptions', 'liveRooms']
      });

      if (!table) {
        this.sendError(client, 'TABLE_NOT_FOUND', 'common.websocket.table_not_found', 'subscribe');
        return;
      }

      // Filter active live rooms and populate license URL
      if (table.liveRooms) {
        const licenseUrl = this.configService.tcliveConfig.liveLicenseUrl;
        table.liveRooms = table.liveRooms
          .filter(room => room.status === 1)
          .map(room => { room.tc_live_license_url = licenseUrl; return room; });
      }

      // 添加订阅
      clientSubscription.subscriptions.add(subscriptionId);

      this.logger.debug(`Client ${clientId} subscribed to: ${subscriptionId}`);

      // 查询当前进行中的回合
      const currentRound = await this.gameService.getLastActiveRound(table.id);

      // 查询当前用户在当前回合的下注
      let userBets = [];
      if (clientSubscription.userId && currentRound) {
        userBets = await this.userBetRepository.find({
          where: {
            user_id: clientSubscription.userId,
            round_id: currentRound.id,
          },
        });
      }

      // 查询用户余额
      const wallet = await this.userWalletRepository.findOne({
        where: { user_id: clientSubscription.userId }
      });

      // 发送订阅成功响应
      this.sendToClient(client, {
        type: 'subscribed',
        topic,
        subscriptionId,
        data: {
          tableInfo: table,
          currentRound,
          userBets,
          balance: wallet?.balance ?? 0,
        },
      });
    } catch (err) {
      this.logger.error('Subscribe error:', err);
      this.sendError(client, 'SUBSCRIBE_ERROR', 'common.websocket.subscribe_error', 'subscribe');
    }
  }

  /**
   * 处理取消订阅桌子
   */
  handleUnsubscribe(client: WebSocket, message: WebsocketMessage) {
    const clientId = this.findClientId(client);
    if (!clientId) {
      return;
    }

    const { topic, data } = message;

    if (topic !== 'table' && topic !== 'table_control') {
      return;
    }

    const { tableId } = data;

    if (!tableId) {
      return;
    }

    const subscriptionId = `${topic}:${tableId}`;

    const clientSubscription = this.clients.get(clientId);

    // 检查是否已订阅
    if (!clientSubscription.subscriptions.has(subscriptionId)) {
      return;
    }

    // 移除订阅
    clientSubscription.subscriptions.delete(subscriptionId);

    this.logger.debug(`Client ${clientId} unsubscribed from: ${subscriptionId}`);

    this.sendToClient(client, {
      type: 'unsubscribed',
      topic: 'table',
      subscriptionId,
    });
  }

  /**
   * 处理下注（支持批量下注）
   */
  async handlePlaceBet(client: WebSocket, message: WebsocketMessage) {
    const clientId = this.findClientId(client);
    const clientSubscription = this.clients.get(clientId);

    let tableId = 0;
    try {
      // 支持单个下注和批量下注
      const bets = message.data;

      if (bets.length === 0) {
        this.sendError(client, 'INVALID_BET_DATA', 'common.websocket.invalid_bet_data', 'place_bet');
        return;
      }

      // 验证所有下注数据
      for (const betData of bets) {
        const { tableId, roundId, betOptionId, betAmount } = betData;
        if (!tableId || !roundId || !betOptionId || !betAmount) {
          this.sendError(client, 'INVALID_BET_DATA', 'common.websocket.invalid_bet_data', 'place_bet');
          return;
        }
      }
      tableId = bets[0].tableId;

      // 获取客户端语言
      const i18nLang = clientSubscription.lang;

      // 调用下注服务，传递语言参数
      const placedBets = await this.gameService.placeBet(
        clientSubscription.userId,
        bets.map((bet: any) => ({
          roundId: bet.roundId,
          betOptionId: bet.betOptionId,
          betAmount: bet.betAmount,
          odds: bet.odds || 0,
        })),
        i18nLang
      );

      const lastRoundId = bets[0].roundId;

      // 查询更新后的余额
      const wallet = await this.userWalletRepository.findOne({
        where: { user_id: clientSubscription.userId }
      });

      const round = await this.gameRoundRepository.findOne({
        where: { id: lastRoundId }
      });

      // 查询用户在该回合的所有下注
      const userBets = await this.userBetRepository.find({
        where: {
          user_id: clientSubscription.userId,
          round_id: lastRoundId,
        },
      });

      // 推送下注成功消息给用户
      this.pubsub.publish(this.tablePubsubKey, {
        userId: clientSubscription.userId,
        subscriptionId: `table:${tableId}`,
        topic: 'bet_placed',
        data: userBets,
      });

      // 推送余额更新消息给用户
      this.pubsub.publish(this.tablePubsubKey, {
        userId: clientSubscription.userId,
        subscriptionId: `table:${tableId}`,
        topic: 'balance_updated',
        data: {
          balance: wallet.balance,
        },
      });

      // 推送桌子下注统计更新到桌子频道
      this.pubsub.publish(this.tablePubsubKey, {
        userId: 0, // 广播给所有订阅该桌子的用户
        subscriptionId: `table:${tableId}`,
        topic: 'table_bet_update',
        data: {
          roundId: round.id,
          totalBetAmount: round.total_bet_amount,
        },
      });

      this.logger.debug(`User ${clientSubscription.userId} placed ${bets.length} bet(s) on round ${lastRoundId}`);
    } catch (err) {
      this.logger.error('Place bet error:', err);

      // 返回错误消息（使用客户端语言）
      const errorMessage = this.getI18nText(client, 'common.websocket.bet_error');

      this.sendToClient(client, {
        type: 'error',
        subscriptionId: `table:${tableId}`,
        data: {
          code: 'BET_ERROR',
          message: err.message || errorMessage,
          requestType: 'place_bet',
        },
      });
    }
  }

  handlePing(client: WebSocket, _message: WebsocketMessage) {
    void this.pubsub.refreshInstanceHeartbeat(this.instanceId);
    this.sendToClient(client, {
      type: 'pong',
    });
  }

  /**
   * 广播消息到订阅者
   * @param userId 用户ID（0表示广播给所有订阅者，非0表示只发给特定用户）
   * @param subscriptionId 订阅ID（如 table:1 或 user:123）
   * @param type 消息类型
   * @param data 消息数据
   */
  private broadcastToSubscribers(userId: number | string, subscriptionId: string, type: string, data: any) {
    // 确保 userId 为数字类型（Redis 传输可能变成字符串）
    const userIdNum = typeof userId === 'string' ? parseInt(userId, 10) : userId;

    this.logger.debug(`[broadcastToSubscribers] userId=${userIdNum} (原始值: ${userId}, 类型: ${typeof userId}), subscriptionId=${subscriptionId}, type=${type}`);
    this.logger.debug(`[broadcastToSubscribers] 当前连接的客户端数量: ${this.clients.size}`);

    const message = {
      type,
      data,
      subscriptionId,
    };

    let sentCount = 0;

    for (const [clientId, clientSubscription] of this.clients) {
      // 如果指定了userId（非0），只发送给该用户
      // 如果userId为0，发送给所有订阅了该subscriptionId的客户端
      const matchUserId = userIdNum === 0 || clientSubscription.userId === userIdNum;
      const hasSubscription = clientSubscription.subscriptions.has(subscriptionId);

      this.logger.debug(`[broadcastToSubscribers] clientId=${clientId}, clientUserId=${clientSubscription.userId}, matchUserId=${matchUserId}, hasSubscription=${hasSubscription}, subscriptions=${Array.from(clientSubscription.subscriptions).join(',')}`);

      const shouldSend = matchUserId && hasSubscription;

      if (shouldSend) {
        try {
          this.sendToClient(clientSubscription.client, message);
          sentCount++;
          this.logger.debug(`[broadcastToSubscribers] 成功发送消息给 clientId=${clientId}, userId=${clientSubscription.userId}`);
        } catch (error) {
          this.logger.error(
            `Failed to send message to client ${clientId}:`,
            error,
          );
          // Remove disconnected client
          this.clients.delete(clientId);
        }
      }
    }

    this.logger.debug(`[broadcastToSubscribers] Broadcast ${type} to ${subscriptionId}: ${sentCount} clients`);
  }

  /**
   * 发送错误消息给客户端（支持多语言）
   */
  private sendError(client: WebSocket, code: string, i18nKey: string, requestType?: string) {
    const clientId = this.findClientId(client);
    const clientSubscription = this.clients.get(clientId);
    const lang = clientSubscription?.lang || 'en-US';

    const message = this.i18n.t(i18nKey, { lang });

    this.sendToClient(client, {
      type: 'error',
      data: {
        code,
        message,
        requestType,
      },
    });
  }

  /**
   * 获取客户端的翻译文本
   */
  private getI18nText(client: WebSocket, key: string, args?: any): string {
    const clientId = this.findClientId(client);
    const clientSubscription = this.clients.get(clientId);
    const lang = clientSubscription?.lang || 'en-US';

    return this.i18n.t(key, { lang, args });
  }

  private sendToClient(client: WebSocket, message: any) {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(message));
    }
  }

  private generateClientId(): string {
    return `client_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
  }

  private findClientId(client: WebSocket): string | null {
    for (const [clientId, clientSubscription] of this.clients) {
      if (clientSubscription.client === client) {
        return clientId;
      }
    }
    return null;
  }

  getConnectedClientsCount(): number {
    return this.clients.size;
  }

  getSubscriptionStats(): Record<string, number> {
    const stats: Record<string, number> = {};

    for (const topic of SubscriptionTopics) {
      stats[topic] = 0;
    }

    for (const clientSubscription of this.clients.values()) {
      for (const subscription of clientSubscription.subscriptions) {
        stats[subscription]++;
      }
    }

    return stats;
  }
}
