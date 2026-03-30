import { ModelsModule } from './models/models.module';
import { AdminControllersModule } from './controllers/admin/admin.controllers.module';
import { ControllersModule } from './controllers/controllers.module';
import { Module } from '@nestjs/common';
import { TasksModule } from './tasks/tasks.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SharedModule } from './shared/shared.module';
import { ApiConfigService } from './shared/api-config.service';
import { addTransactionalDataSource } from 'typeorm-transactional';
import { DataSource } from 'typeorm';
import { ScheduleModule } from '@nestjs/schedule';
import { ServicesModule } from './services/services.module';
import { RedisModule } from '@liaoliaots/nestjs-redis';
import { QueueModule } from './queue/queue.module';
import { WebsocketModule } from './websocket/websocket.module';
import { PubSubModule } from './pubsub/pubsub.module';
import { I18nConfigModule } from './i18n/i18n.module';
import { MailerModule } from '@nestjs-modules/mailer';

@Module({
  imports: [
    I18nConfigModule,
    TypeOrmModule.forRootAsync({
      imports: [SharedModule],
      useFactory: (configService: ApiConfigService) =>
        configService.mysqlConfig,
      inject: [ApiConfigService],
      dataSourceFactory: async (options) => {
        if (!options) {
          throw new Error('Invalid options passed');
        }
        return addTransactionalDataSource(new DataSource(options));
      },
    }),
    RedisModule.forRootAsync({
      imports: [SharedModule],
      useFactory: async (configService: ApiConfigService) => configService.redisConfig,
      inject: [ApiConfigService],
    }),
    MailerModule.forRootAsync({
      useFactory: async (configService: ApiConfigService) => configService.mailConfig,
      inject: [ApiConfigService],
    }),
    QueueModule,
    PubSubModule,
    ScheduleModule.forRoot(),
    ModelsModule,
    ServicesModule,
    ControllersModule,
    AdminControllersModule,
    TasksModule,
    WebsocketModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
