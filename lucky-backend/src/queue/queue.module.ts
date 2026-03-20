import { BullModule } from '@nestjs/bull';
import { Global, Module } from '@nestjs/common';
import { QueueProcessor } from './queue.processor';
import { QueueService } from './queue.service';
import { ApiConfigService } from 'src/shared/api-config.service';
import { SharedModule } from 'src/shared/shared.module';

@Global()
@Module({
  imports: [
    BullModule.registerQueueAsync({
      name: 'queue',
      imports: [SharedModule],
      useFactory: async (configService: ApiConfigService) => {
        const redisUrl = configService.redisConfig.config.url;
        const url = new URL(redisUrl);

        return {
          prefix: '{bull}',
          redis: {
            host: url.hostname,
            port: parseInt(url.port) || 6379,
            username: url.username || undefined,
            password: url.password || undefined,
            tls: url.protocol === 'rediss:' ? {} : undefined,
            enableReadyCheck: false,
            maxRetriesPerRequest: null,
          },
        };
      },
      inject: [ApiConfigService],
    }),
  ],
  providers: [QueueProcessor, QueueService],
  exports: [QueueService],
})
export class QueueModule {}
