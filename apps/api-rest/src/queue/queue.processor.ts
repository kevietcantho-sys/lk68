import { Processor, Process } from '@nestjs/bull';
import { Logger } from '@nestjs/common';
import { ModuleRef } from '@nestjs/core';
import { Job } from 'bull';
import { GameService } from 'src/services/game.service';
import { WalletService } from 'src/services/wallet.service';

@Processor('queue')
export class QueueProcessor {
  private readonly logger = new Logger(QueueProcessor.name);
  constructor(
    private moduleRef: ModuleRef,
  ) {}


  @Process({ name: 'settle-round', concurrency: 100 })
  async handleSettleRound(job: Job) {
    const { roundId } = job.data;
    this.logger.debug(`开始处理回合 ${roundId} 的结算任务`);

    try {
      const gameService = this.moduleRef.get(GameService, { strict: false });
      await gameService.settleRound(roundId, true);
      this.logger.debug(`回合 ${roundId} 结算完成`);
    } catch (error) {
      this.logger.error(`回合 ${roundId} 结算失败:`, error instanceof Error ? error.stack : error);
      throw error; // 重新抛出错误以触发重试
    }
  }

  @Process({ name: 'refund-round', concurrency: 100 })
  async handleRefundRound(job: Job) {
    const { roundId } = job.data;
    this.logger.debug(`开始处理回合 ${roundId} 的退款任务`);

    try {
      const gameService = this.moduleRef.get(GameService, { strict: false });
      await gameService.refundRound(roundId, true);
      this.logger.debug(`回合 ${roundId} 退款完成`);
    } catch (error) {
      this.logger.error(`回合 ${roundId} 退款失败:`, error instanceof Error ? error.stack : error);
      throw error;
    }
  }

  @Process({ name: 'process-deposit-order', concurrency: 10 })
  async handleProcessDepositOrder(job: Job) {
    const { orderNo } = job.data;
    this.logger.debug(`开始处理充值订单 ${orderNo}`);

    try {
      const walletService = this.moduleRef.get(WalletService, { strict: false });
      await walletService.processDepositOrder(orderNo);
      this.logger.debug(`充值订单 ${orderNo} 处理完成`);
    } catch (error) {
      this.logger.error(`充值订单 ${orderNo} 处理失败:`, error instanceof Error ? error.stack : error);
      throw error;
    }
  }

  @Process({ name: 'check-withdraw-order', concurrency: 10 })
  async handleCheckWithdrawOrder(job: Job) {
    const { orderNo } = job.data;
    this.logger.debug(`开始检查提现订单 ${orderNo}`);

    try {
      const walletService = this.moduleRef.get(WalletService, { strict: false });
      await walletService.checkWithdrawOrder(orderNo);
      this.logger.debug(`提现订单 ${orderNo} 检查完成`);
    } catch (error) {
      this.logger.error(`提现订单 ${orderNo} 检查失败:`, error instanceof Error ? error.stack : error);
      throw error;
    }
  }

  @Process({ name: 'adjust-cockfight-odds', concurrency: 10 })
  async handleAdjustCockfightOdds(job: Job) {
    const { roundId } = job.data;
    this.logger.debug(`开始处理回合 ${roundId} 的自动赔率调整`);

    try {
      const gameService = this.moduleRef.get(GameService, { strict: false });
      await gameService.adjustCockfightOdds(roundId);
      this.logger.debug(`回合 ${roundId} 自动赔率调整完成`);
    } catch (error) {
      this.logger.error(`回合 ${roundId} 自动赔率调整失败:`, error instanceof Error ? error.stack : error);
      throw error;
    }
  }

}
