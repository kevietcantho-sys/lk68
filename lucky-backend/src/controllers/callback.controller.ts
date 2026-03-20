import { Body, Controller, Logger, Post, All, Param, Query } from '@nestjs/common';
import { APIException } from 'src/exceptions';
import { QueueService } from 'src/queue/queue.service';

@Controller('/callback')
export class CallbackController {
  private readonly logger = new Logger(CallbackController.name);

  constructor(
    private queueService: QueueService,
  ) {}

  @All('deposit')
  async deposit( @Body() body: any) {
    try {
      this.logger.log(`Received deposit callback: ${JSON.stringify(body)}`);

      const { orderNo, transaction_code } = body;

      if (!orderNo && !transaction_code) {
        this.logger.error('Missing orderNo in callback');
        throw new APIException("Missing orderNo")
      }

      // Process the deposit order via queue
      await this.queueService.addProcessDepositOrder(orderNo || transaction_code);

      return true;
    } catch (error) {
      this.logger.error(`Deposit callback error: ${error.message}`, error.stack);
      throw new APIException(error.message)
    }
  }

  @All('withdraw')
  async withdraw(@Body() body: any) {
    try {
      this.logger.log(`Received withdraw callback: ${JSON.stringify(body)}`);

      const { orderNo, transaction_code } = body;

      if (!orderNo && !transaction_code) {
        this.logger.error('Missing orderNo in withdraw callback');
        throw new APIException("Missing orderNo")
      }

      // Process the withdraw order via queue
      await this.queueService.addCheckWithdrawOrder(orderNo || transaction_code);

      return true;
    } catch (error) {
      this.logger.error(`Withdraw callback error: ${error.message}`, error.stack);
      return false;
    }
  }
}
