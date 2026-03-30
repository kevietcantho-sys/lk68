import { Injectable, Logger } from "@nestjs/common";
import { Cron } from "@nestjs/schedule";
import { GameService } from "../services/game.service";
import { RedisLockService } from "../services/redis-lock.service";
import { TaskLock } from "../decorators/task-lock.decorator";

@Injectable()
export class SettleTask {
  private readonly logger = new Logger(SettleTask.name);

  constructor(
    private gameService: GameService,
    private redisLockService: RedisLockService,
  ) {}

  /**
   * 每分钟检查一次超时未结算的回合
   */
  @Cron('0 * * * * *')
  @TaskLock('task:settle-check', { ttl: 120 })
  async checkUnsettledRounds() {
    await this.gameService.checkUnsettledRounds();
  }

  /**
   * 每分钟检查一次待退款的回合，防止遗漏
   */
  @Cron('30 * * * * *')
  @TaskLock('task:refund-check', { ttl: 120 })
  async checkPendingRefundRounds() {
    await this.gameService.checkPendingRefundRounds();
  }
}
