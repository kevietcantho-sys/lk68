import { Injectable, Logger } from '@nestjs/common';
import { Interval } from '@nestjs/schedule';
import { OnlineUserService } from '../services/online-user.service';
import { RedisLockService } from '../services/redis-lock.service';
import { TaskLock } from '../decorators/task-lock.decorator';

@Injectable()
export class OnlineUserStatsTask {
  private readonly logger = new Logger(OnlineUserStatsTask.name);

  constructor(
    private readonly onlineUserService: OnlineUserService,
    private readonly redisLockService: RedisLockService,
  ) {}

  @Interval(10000)
  @TaskLock('task:online-user-stats', { ttl: 120 })
  async collectOnlineUserStats() {
    const totalOnlineUsers = await this.onlineUserService.getCurrentTotalOnlineUsers();
    await this.onlineUserService.recordHourlyPeak(totalOnlineUsers);
  }
}
