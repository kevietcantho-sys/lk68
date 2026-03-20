import { Logger } from '@nestjs/common';
import { LockOptions, RedisLockService } from 'src/services/redis-lock.service';

type LockKeyFactory = (this: any, ...args: any[]) => string;

export interface TaskLockOptions extends LockOptions {
  /**
   * 是否自动续期,默认 true
   */
  autoExtend?: boolean;
  /**
   * 自动续期期隔(毫秒)
   */
  extendIntervalMs?: number;
  /**
   * 最大续时间隔(毫秒),默认无限制
   */
  maxExtendMs?: number;
}

/**
 * Wraps a task method with a Redis lock so it only runs once across processes.
 * Usage: @TaskLock('task:foo', { ttl: 60 })
 */
export function TaskLock(
  lockKeyOrFactory: string | LockKeyFactory,
  options: TaskLockOptions = {},
) {
  return function (
    target: Record<string, any>,
    propertyKey: string | symbol,
    descriptor: TypedPropertyDescriptor<any>,
  ) {
    if (!descriptor.value || typeof descriptor.value !== 'function') {
      throw new Error('@TaskLock can only be applied to methods');
    }

    const originalMethod = descriptor.value;
    const fallbackLogger = new Logger(
      `${target.constructor?.name ?? 'Task'}.${String(propertyKey)}`,
    );

    descriptor.value = async function (...args: any[]) {
      const instance = this as {
        redisLockService?: RedisLockService;
        logger?: Logger;
      };

      const logger = instance?.logger ?? fallbackLogger;
      const lockService =
        instance?.redisLockService ?? RedisLockService.getInstance();

      if (!lockService) {
        logger.error('TaskLock decorator could not resolve RedisLockService');
        return;
      }

      const {
        ttl = 30,
        autoExtend = true,
        extendIntervalMs,
        maxExtendMs = Number.POSITIVE_INFINITY,
      } = options;

      const lockKey =
        typeof lockKeyOrFactory === 'function'
          ? lockKeyOrFactory.apply(this, args)
          : lockKeyOrFactory;

      if (!lockKey) {
        logger.error('TaskLock decorator requires a non-empty lock key');
        return;
      }

      let lockValue: string | null = null;
      try {
        lockValue = await lockService.acquire(lockKey, { ttl });
      } catch (error) {
        logger.error(
          `Failed to acquire redis lock ${lockKey}`,
          error instanceof Error ? error.stack : error,
        );
        throw error;
      }

      if (!lockValue) {
        logger.debug?.(`Skip ${propertyKey.toString()} because lock is held`);
        return;
      }

      const stopAutoExtend = autoExtend
        ? startAutoExtend(
            lockService,
            lockKey,
            lockValue,
            ttl,
            extendIntervalMs,
            maxExtendMs,
            logger,
          )
        : null;

      try {
        return await originalMethod.apply(this, args);
      } finally {
        stopAutoExtend?.();
        try {
          await lockService.release(lockKey, lockValue);
        } catch (error) {
          logger.error(
            `Failed to release redis lock ${lockKey}`,
            error instanceof Error ? error.stack : error,
          );
        }
      }
    };

    return descriptor;
  };
}

function startAutoExtend(
  lockService: RedisLockService,
  lockKey: string,
  lockValue: string,
  ttl: number,
  extendIntervalMs: number | undefined,
  maxExtendMs: number,
  logger: Logger,
) {
  const interval =
    extendIntervalMs ?? Math.max(1000, Math.floor(ttl * 1000 * 0.6));
  const startedAt = Date.now();
  let stopped = false;

  const timer = setInterval(async () => {
    if (stopped) {
      return;
    }
    const elapsed = Date.now() - startedAt;
    if (elapsed >= maxExtendMs) {
      logger.warn(
        `Lock ${lockKey} reached max auto-extend duration (${elapsed}ms)`,
      );
      stop();
      return;
    }

    try {
      const extended = await lockService.extend(lockKey, lockValue, ttl);
      if (!extended) {
        logger.warn(`Lock ${lockKey} auto-extend failed, stopping renewal`);
        stop();
      }
    } catch (error) {
      logger.error(
        `Lock ${lockKey} auto-extend threw error`,
        error instanceof Error ? error.stack : error,
      );
      stop();
    }
  }, interval);
  timer.unref?.();

  const stop = () => {
    if (stopped) {
      return;
    }
    stopped = true;
    clearInterval(timer);
  };

  return stop;
}
