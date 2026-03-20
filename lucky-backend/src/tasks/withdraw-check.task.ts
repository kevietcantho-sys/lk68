import { Injectable, Logger } from "@nestjs/common";
import { Cron } from "@nestjs/schedule";
import { WalletService } from "../services/wallet.service";
import { RedisLockService } from "../services/redis-lock.service";
import { TaskLock } from "../decorators/task-lock.decorator";

@Injectable()
export class WithdrawCheckTask {
  private readonly logger = new Logger(WithdrawCheckTask.name);

  constructor(
    private readonly walletService: WalletService,
    private readonly redisLockService: RedisLockService,
  ) {}

  // Run every minute
  @Cron('0 * * * * *')
  @TaskLock('task:withdraw-check', { ttl: 120 })
  async checkOrders() {
    this.logger.debug('Withdraw check task start');

    // Process new withdraw orders (submit to payment gateway)
    await this.walletService.processWithdrawOrders();

    // Check existing processing orders (query payment status)
    await this.walletService.checkWithdrawOrders();

    this.logger.debug('Withdraw check task end');
  }
}
