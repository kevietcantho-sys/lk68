import { Injectable, Logger } from '@nestjs/common';
import { InjectRedis } from '@liaoliaots/nestjs-redis';
import Redis from 'ioredis';

export interface LockOptions {
  /** 锁的超时时间(秒),默认 30 秒 */
  ttl?: number;
}

@Injectable()
export class RedisLockService {
  private readonly logger = new Logger(RedisLockService.name);
  private static instance: RedisLockService | null = null;

  constructor(@InjectRedis() private readonly redis: Redis) {
    RedisLockService.instance = this;
  }

  static getInstance(): RedisLockService | null {
    return this.instance;
  }

  /**
   * 尝试获取分布式锁
   * @param key 锁的键名
   * @param options 锁选项
   * @returns 锁的值(用于释放),获取失败返回 null
   */
  async acquire(key: string, options: LockOptions = {}): Promise<string | null> {
    const { ttl = 30 } = options;
    const lockKey = `lock:${key}`;
    const lockValue = `${process.pid}-${Date.now()}-${Math.random()}`;

    const acquired = await this.redis.set(lockKey, lockValue, 'EX', ttl, 'NX');

    if (acquired) {
      this.logger.debug(`锁获取成功: ${key}`);
      return lockValue;
    }

    this.logger.debug(`锁获取失败: ${key}`);
    return null;
  }

  /**
   * 释放分布式锁
   * @param key 锁的键名
   * @param lockValue 锁的值(由 acquire 返回)
   * @returns 是否成功释放
   */
  async release(key: string, lockValue: string): Promise<boolean> {
    const lockKey = `lock:${key}`;

    // 使用 Lua 脚本确保只释放自己持有的锁
    const script = `
      if redis.call("get", KEYS[1]) == ARGV[1] then
        return redis.call("del", KEYS[1])
      else
        return 0
      end
    `;

    const result = await this.redis.eval(script, 1, lockKey, lockValue);
    const released = result === 1;

    if (released) {
      this.logger.debug(`锁释放成功: ${key}`);
    } else {
      this.logger.warn(`锁释放失败(可能已过期或被其他进程持有): ${key}`);
    }

    return released;
  }

  async extend(key: string, lockValue: string, ttl: number): Promise<boolean> {
    const lockKey = `lock:${key}`;
    const script = `
      if redis.call("get", KEYS[1]) == ARGV[1] then
        return redis.call("expire", KEYS[1], ARGV[2])
      else
        return 0
      end
    `;

    const result = await this.redis.eval(script, 1, lockKey, lockValue, ttl);
    const extended = result === 1;

    if (extended) {
      this.logger.debug(`锁续期成功: ${key}`);
    } else {
      this.logger.warn(`锁续期失败(可能已过期或被释放): ${key}`);
    }

    return extended;
  }

  /**
   * 检查锁是否存在
   * @param key 锁的键名
   * @returns 锁是否存在
   */
  async isLocked(key: string): Promise<boolean> {
    const lockKey = `lock:${key}`;
    const exists = await this.redis.exists(lockKey);
    return exists === 1;
  }
}
