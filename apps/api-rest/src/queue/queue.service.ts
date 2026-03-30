import { Injectable, Logger } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';

@Injectable()
export class QueueService {
  private readonly logger = new Logger(QueueService.name);

  constructor(
    @InjectQueue('queue') private readonly queue: Queue,
  ) {}

  async addSettleRound(roundId: number) {
    try {
      await this.queue.add('settle-round', { roundId }, {
        delay: 0,
        attempts: 3,
        backoff: 5000,
      });
    } catch (error) {
      this.logger.error(`添加结算任务失败 roundId=${roundId}:`, error instanceof Error ? error.message : error);
      throw error;
    }
  }

  async addRefundRound(roundId: number, delay = 0) {
    try {
      await this.queue.add('refund-round', { roundId }, {
        delay,
        attempts: 3,
        backoff: 5000,
      });
    } catch (error) {
      this.logger.error(`添加退款任务失败 roundId=${roundId}:`, error instanceof Error ? error.message : error);
      throw error;
    }
  }

  async addProcessDepositOrder(orderNo: string) {
    try {
      await this.queue.add('process-deposit-order', { orderNo }, {
        delay: 0,
        attempts: 3,
        backoff: 5000,
      });
    } catch (error) {
      this.logger.error(`添加充值订单处理任务失败 orderNo=${orderNo}:`, error instanceof Error ? error.message : error);
      throw error;
    }
  }

  async addCheckWithdrawOrder(orderNo: string) {
    try {
      await this.queue.add('check-withdraw-order', { orderNo }, {
        delay: 0,
        attempts: 3,
        backoff: 5000,
      });
    } catch (error) {
      this.logger.error(`添加提现订单检查任务失败 orderNo=${orderNo}:`, error instanceof Error ? error.message : error);
      throw error;
    }
  }

  async addAdjustCockfightOdds(roundId: number) {
    try {
      await this.queue.add('adjust-cockfight-odds', { roundId }, {
        delay: 0,
        attempts: 3,
        backoff: 3000,
        removeOnComplete: true,
        removeOnFail: false,
      });
    } catch (error) {
      this.logger.error(`添加自动调整赔率任务失败 roundId=${roundId}:`, error instanceof Error ? error.message : error);
      throw error;
    }
  }
}
