import { Injectable, Logger } from "@nestjs/common";
import { Cron } from "@nestjs/schedule";
import { TaskLock } from "src/decorators/task-lock.decorator";
import { GameService } from "src/services/game.service";

@Injectable()
export class RoundCleanupTask {
  private readonly logger = new Logger(RoundCleanupTask.name);

  constructor(
    private readonly gameService: GameService,
  ) {}

  /**
   * 每分钟检查一次超过12小时仍未完成/未取消的回合，并强制取消
   */
  @Cron('0 * * * * *')
  @TaskLock('task:round-cleanup', { ttl: 600 })
  async cancelExpiredRounds() {
    await this.gameService.cancelExpiredRounds();
  }
}
