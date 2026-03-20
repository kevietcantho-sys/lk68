import { Injectable, Logger } from "@nestjs/common";
import { Cron } from "@nestjs/schedule";
import { WalletService } from "../services/wallet.service";
import { RedisLockService } from "../services/redis-lock.service";
import { TaskLock } from "../decorators/task-lock.decorator";

@Injectable()
export class DepositCheckTask {
  private readonly logger = new Logger(DepositCheckTask.name);

  constructor(
    private readonly walletService: WalletService,
    private readonly redisLockService: RedisLockService,
  ) {}

  // Run every minutes
  @Cron('0 * * * * *')
  @TaskLock('task:deposit-check', { ttl: 120 })
  async checkOrders() {
    this.logger.debug('Deposit check task start');
    await this.walletService.checkDepositOrders();
    this.logger.debug('Deposit check task end');
  }
}
