import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { OnlineUserStat } from 'src/models/OnlineUserStat';
import { InjectRedis } from '@liaoliaots/nestjs-redis';
import Redis from 'ioredis';
import moment from 'moment';

interface InstanceOnlineStat {
  instanceId: string;
  onlineUsers: number;
}

@Injectable()
export class OnlineUserService {
  private readonly logger = new Logger(OnlineUserService.name);
  private readonly instancesKey = 'ws:instances';
  private readonly instanceUsersKeyPrefix = 'ws:instance:users';
  private readonly instanceHeartbeatKeyPrefix = 'ws:instance:heartbeat';

  constructor(
    @InjectRedis()
    private readonly redis: Redis,
    @InjectRepository(OnlineUserStat)
    private readonly onlineUserStatRepository: Repository<OnlineUserStat>,
  ) {}

  /**
   * 获取所有实例的在线用户数据
   */
  async getInstancesOnlineUsers(): Promise<InstanceOnlineStat[]> {
    const instanceIds = await this.redis.smembers(this.instancesKey);
    if (!instanceIds.length) {
      return [];
    }

    // Redis Cluster模式下，不同instanceId的key在不同slot，
    // 使用Promise.all并发查询，而不是multi()
    const results = await Promise.all(
      instanceIds.map(async (instanceId) => {
        try {
          const [onlineUsers, ttl] = await Promise.all([
            this.redis.hlen(this.getInstanceUsersKey(instanceId)),
            this.redis.pttl(this.getInstanceHeartbeatKey(instanceId)),
          ]);
          return { instanceId, onlineUsers, ttl, error: null };
        } catch (error) {
          return { instanceId, onlineUsers: 0, ttl: -1, error };
        }
      }),
    );

    const stats: InstanceOnlineStat[] = [];
    const staleInstances: string[] = [];

    for (const result of results) {
      const { instanceId, onlineUsers, ttl, error } = result;

      if (error) {
        this.logger.warn(
          `[getInstancesOnlineUsers] Failed to read data for instance ${instanceId}: ${error.message}`,
        );
        staleInstances.push(instanceId);
        continue;
      }

      if (ttl <= 0 || onlineUsers <= 0) {
        staleInstances.push(instanceId);
        continue;
      }

      stats.push({ instanceId, onlineUsers });
    }

    if (staleInstances.length) {
      await Promise.all(staleInstances.map((instanceId) => this.cleanupInstance(instanceId)));
    }

    return stats;
  }

  /**
   * 获取当前总在线人数
   */
  async getCurrentTotalOnlineUsers(): Promise<number> {
    const instances = await this.getInstancesOnlineUsers();
    return instances.reduce((sum, item) => sum + item.onlineUsers, 0);
  }

  /**
   * 记录每小时的最大在线人数
   */
  async recordHourlyPeak(totalOnlineUsers: number): Promise<void> {
    const statHour = moment().startOf('hour').toDate();

    const existing = await this.onlineUserStatRepository.findOne({
      where: { stat_hour: statHour },
    });

    if (existing) {
      if (totalOnlineUsers > existing.max_online_users) {
        existing.max_online_users = totalOnlineUsers;
        await this.onlineUserStatRepository.save(existing);
      }
    } else {
      await this.onlineUserStatRepository.save({
        stat_hour: statHour,
        max_online_users: totalOnlineUsers,
      });
    }
  }

  /**
   * 获取最近N小时的在线人数趋势数据
   */
  async getHourlyTrend(hours: number): Promise<Array<{ hour: string; max_online_users: number }>> {
    const sanitizedHours = Number.isFinite(hours) ? Math.floor(hours) : 0;
    const safeHours = Math.min(Math.max(sanitizedHours, 1), 360); // 最多支持15天
    const end = moment().startOf('hour');
    const start = moment(end).subtract(safeHours - 1, 'hours');

    const records = await this.onlineUserStatRepository
      .createQueryBuilder('stat')
      .where('stat.stat_hour BETWEEN :start AND :end', {
        start: start.toDate(),
        end: end.toDate(),
      })
      .orderBy('stat.stat_hour', 'ASC')
      .getMany();

    const recordMap = new Map(
      records.map((record) => [moment(record.stat_hour).format('YYYY-MM-DD HH:00'), record.max_online_users]),
    );

    const trend: Array<{ hour: string; max_online_users: number }> = [];
    for (const cursor = moment(start); cursor.isSameOrBefore(end); cursor.add(1, 'hour')) {
      const hourKey = cursor.format('YYYY-MM-DD HH:00');
      trend.push({
        hour: hourKey,
        max_online_users: recordMap.get(hourKey) ?? 0,
      });
    }

    return trend;
  }

  private getInstanceUsersKey(instanceId: string): string {
    return `ws:instance:{${instanceId}}:users`;
  }

  private getInstanceHeartbeatKey(instanceId: string): string {
    return `ws:instance:{${instanceId}}:heartbeat`;
  }

  private async cleanupInstance(instanceId: string) {
    this.logger.warn(`[cleanupInstance] Removing stale instance ${instanceId}`);
    // Redis Cluster模式下，instancesKey与其他key在不同slot，需要串行执行
    await this.redis.del(this.getInstanceUsersKey(instanceId));
    await this.redis.del(this.getInstanceHeartbeatKey(instanceId));
    await this.redis.srem(this.instancesKey, instanceId);
  }
}
