import { NestFactory } from '@nestjs/core';
import { Module } from '@nestjs/common';
import { TasksModule } from './tasks/tasks.module';
import { AppModule } from './app.module';

@Module({
  imports: [
    AppModule,
    TasksModule,
  ],
  controllers: [],
  providers: [],
})
export class ScheduleModule {}

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(ScheduleModule);
}

bootstrap();
