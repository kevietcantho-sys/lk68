import { Injectable, Logger, OnModuleDestroy } from '@nestjs/common';
import Redis from 'ioredis';
import { ApiConfigService } from 'src/shared/api-config.service';

@Injectable()
export class PubSubService implements OnModuleDestroy {
  private readonly logger = new Logger(PubSubService.name);
  private readonly userChannelPrefix = 'websocket:user';
  private readonly userSessionKeyPrefix = 'ws:user:sessions';
  private readonly instancesKey = 'ws:instances';
  private readonly instanceUsersKeyPrefix = 'ws:instance:users';
  private readonly instanceHeartbeatKeyPrefix = 'ws:instance:heartbeat';
  private publisher: Redis;
  private subscriber: Redis;
  private handlers: Map<string, ((msg: any) => void)[]> = new Map();

  constructor(private apiConfigService: ApiConfigService) {
    this.publisher = new Redis(this.apiConfigService.redisConfig.config.url);
    this.subscriber = new Redis(this.apiConfigService.redisConfig.config.url);

    this.subscriber.on('message', (channel, message) => {
      try {
        this.logger.debug(`[subscriber] 收到消息 from channel: ${channel}`);
        this.logger.debug(`[subscriber] 消息内容: ${message}`);
        const parsed = JSON.parse(message);
        const cbs = this.handlers.get(channel) || [];
        this.logger.debug(`[subscriber] 找到 ${cbs.length} 个回调函数`);
        cbs.forEach((cb) => cb(parsed));
      } catch (err) {
        this.logger.error(`Redis message parse error: ${err.message}`);
      }
    });
  }

  async publish(channel: string, payload: any) {
    const str = JSON.stringify(payload);
    this.logger.debug(`[publish] 准备发布消息到频道 ${channel}`);
    this.logger.debug(`[publish] 消息内容: ${str}`);
    const result = await this.publisher.publish(channel, str);
    this.logger.debug(`[publish] 发布完成，订阅者数量: ${result}`);
  }

  async publishToUser(payload: { userId: number | string; subscriptionId: string; topic: string; data: any }) {
    const { userId } = payload;
    if (userId === undefined || userId === null) {
      this.logger.warn('[publishToUser] userId 未定义，跳过发送');
      return;
    }

    const targetInstances = await this.getUserTargetInstances(userId);

    if (!targetInstances.length) {
      this.logger.debug(`[publishToUser] 用户 ${userId} 当前无注册实例，跳过发送`);
      return;
    }

    const str = JSON.stringify(payload);

    for (const instanceId of targetInstances) {
      const result = await this.publisher.publish(this.getUserChannel(instanceId), str);
      if (result === 0) {
        await this.cleanupUserInstance(userId, instanceId);
      }
    }
  }

  async subscribe(channel: string, callback: (msg: any) => void) {
    if (!this.handlers.has(channel)) {
      this.handlers.set(channel, []);
      await this.subscriber.subscribe(channel);
      this.logger.debug(`Subscribed to ${channel}`);
    }
    this.handlers.get(channel).push(callback);
  }

  async registerUserSession(userId: number | string, instanceId: string, clientId: string) {
    if (!userId || !instanceId || !clientId) {
      this.logger.warn('[registerUserSession] 参数不完整，跳过注册');
      return;
    }

    const key = this.getUserSessionKey(userId);
    const member = this.getSessionMember(instanceId, clientId);

    await this.publisher.sadd(key, member);
    await this.incrementInstanceOnlineUser(instanceId, userId);

    this.logger.debug(
      `[registerUserSession] user=${userId}, instance=${instanceId}, client=${clientId}`,
    );
  }

  async unregisterUserSession(userId: number | string, instanceId: string, clientId: string) {
    if (!userId || !instanceId || !clientId) {
      return;
    }

    const key = this.getUserSessionKey(userId);
    const member = this.getSessionMember(instanceId, clientId);

    await this.publisher.srem(key, member);

    const remaining = await this.publisher.scard(key);
    if (remaining === 0) {
      await this.publisher.del(key);
    }

    await this.decrementInstanceOnlineUser(instanceId, userId);

    this.logger.debug(
      `[unregisterUserSession] user=${userId}, instance=${instanceId}, client=${clientId}, remaining=${remaining}`,
    );
  }

  getUserChannel(instanceId: string): string {
    return `${this.userChannelPrefix}:${instanceId}`;
  }

  async onModuleDestroy() {
    await this.publisher.quit();
    await this.subscriber.quit();
  }

  private getUserSessionKey(userId: number | string): string {
    return `${this.userSessionKeyPrefix}:${userId}`;
  }

  private getSessionMember(instanceId: string, clientId: string): string {
    return `${instanceId}:${clientId}`;
  }

  private getInstanceUsersKey(instanceId: string): string {
    return `ws:instance:{${instanceId}}:users`;
  }

  private getInstanceHeartbeatKey(instanceId: string): string {
    return `ws:instance:{${instanceId}}:heartbeat`;
  }

  async resetInstanceOnlineUsers(instanceId: string) {
    if (!instanceId) {
      return;
    }

    // Redis Cluster模式下，instancesKey与其他key在不同slot，需要串行执行
    const key = this.getInstanceUsersKey(instanceId);
    await this.publisher.del(key);
    await this.publisher.srem(this.instancesKey, instanceId);
    await this.publisher.del(this.getInstanceHeartbeatKey(instanceId));
    this.logger.debug(`[resetInstanceOnlineUsers] Cleared presence cache for instance=${instanceId}`);
  }

  async refreshInstanceHeartbeat(instanceId: string, ttlSeconds = 15) {
    if (!instanceId) {
      return;
    }

    await this.publisher.set(
      this.getInstanceHeartbeatKey(instanceId),
      Date.now().toString(),
      'EX',
      ttlSeconds,
    );
  }

  private async incrementInstanceOnlineUser(instanceId: string, userId: number | string) {
    const key = this.getInstanceUsersKey(instanceId);
    const newCount = await this.publisher.hincrby(key, String(userId), 1);

    await this.publisher.expire(key, 60 * 60 * 2); // 2小时的TTL，避免脏数据

    await this.publisher.sadd(this.instancesKey, instanceId);
    await this.refreshInstanceHeartbeat(instanceId);
  }

  private async decrementInstanceOnlineUser(instanceId: string, userId: number | string) {
    const key = this.getInstanceUsersKey(instanceId);
    const remainingForUser = await this.publisher.hincrby(key, String(userId), -1);

    if (remainingForUser <= 0) {
      await this.publisher.hdel(key, String(userId));
    }

    const totalRemaining = await this.publisher.hlen(key);
    if (totalRemaining === 0) {
      // Redis Cluster模式下，instancesKey与其他key在不同slot，需要串行执行
      await this.publisher.del(key);
      await this.publisher.srem(this.instancesKey, instanceId);
      await this.publisher.del(this.getInstanceHeartbeatKey(instanceId));
    } else {
      await this.refreshInstanceHeartbeat(instanceId);
    }
  }

  private async getUserTargetInstances(userId: number | string): Promise<string[]> {
    const key = this.getUserSessionKey(userId);
    const members = await this.publisher.smembers(key);

    if (!members.length) {
      return [];
    }

    const instances = new Set<string>();
    for (const member of members) {
      const [instanceId] = member.split(':');
      if (instanceId) {
        instances.add(instanceId);
      }
    }

    return Array.from(instances);
  }

  private async cleanupUserInstance(userId: number | string, instanceId: string) {
    const key = this.getUserSessionKey(userId);
    const members = await this.publisher.smembers(key);

    if (!members.length) {
      return;
    }

    const toRemove = members.filter((member) => member.startsWith(`${instanceId}:`));
    if (toRemove.length) {
      await this.publisher.srem(key, ...toRemove);
    }

    const remaining = await this.publisher.scard(key);
    if (remaining === 0) {
      await this.publisher.del(key);
    }

    this.logger.debug(
      `[cleanupUserInstance] user=${userId}, instance=${instanceId}, removed=${toRemove.length}, remaining=${remaining}`,
    );
  }
}
