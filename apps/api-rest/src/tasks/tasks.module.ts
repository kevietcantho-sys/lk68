import { Module } from "@nestjs/common";
import { SettleTask } from './settle.task';
import { DepositCheckTask } from './deposit-check.task';
import { WithdrawCheckTask } from './withdraw-check.task';
import { ServicesModule } from "src/services/services.module";
import { OnlineUserStatsTask } from './online-user-stats.task';
import { RoundCleanupTask } from './round-cleanup.task';

@Module({
  imports: [ServicesModule],
  providers: [
    SettleTask,
    DepositCheckTask,
    WithdrawCheckTask,
    OnlineUserStatsTask,
    RoundCleanupTask,
  ],
})
export class TasksModule {}
