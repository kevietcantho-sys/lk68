import {
  ClassSerializerInterceptor,
  HttpStatus,
  Logger,
  UnprocessableEntityException,
  ValidationPipe,
} from '@nestjs/common';
import { NestFactory, Reflector } from '@nestjs/core';
import type { NestExpressApplication } from '@nestjs/platform-express';
import { ExpressAdapter } from '@nestjs/platform-express';
import compression from 'compression';
import { middleware as expressCtx } from 'express-ctx';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import morgan from 'morgan';

import { AppModule } from './app.module';
import { SharedModule } from './shared/shared.module';
import express from 'express';
import { AllExceptionFilter } from './filters/all-exception.filter';
import { ResponseFormatInterceptor } from './interceptors/response-format.interceptor';
import { HttpExceptionFilter } from './filters/http-exception.filter';
import { APIExceptionFilter } from './filters/api-exception.filter';
import { ApiConfigService } from './shared/api-config.service';
import { WsAdapter } from '@nestjs/platform-ws';

export async function bootstrap(): Promise<NestExpressApplication> {
  const isProd = process.env.NODE_ENV === 'production';
  if (isProd) {
    Logger.overrideLogger(['error', 'warn', 'log']);
  } else {
    Logger.overrideLogger(['error', 'warn', 'log', 'debug', 'verbose']);
  }

  const app = await NestFactory.create<NestExpressApplication>(
    AppModule,
    new ExpressAdapter(),
    { cors: true },
  );
  app.useWebSocketAdapter(new WsAdapter(app));
  app.enable('trust proxy'); // only if you're behind a reverse proxy (Heroku, Bluemix, AWS ELB, Nginx, etc)
  app.use(helmet());
  app.use(express.json()); // parse json request body
  app.use(express.urlencoded({ extended: true })); // parse urlencoded request body
  app.setGlobalPrefix('/api'); // use api as global prefix if you don't have subdomain
  // app.use(
  //   rateLimit({
  //     windowMs: 60 * 1000, // 1 minutes
  //     max: 300, // limit each IP to 300 requests per windowMs
  //   }),
  // );
  app.use(compression());
  app.use(morgan('combined'));
  app.enableVersioning();

  const reflector = app.get(Reflector);

  app.useGlobalFilters(
    new AllExceptionFilter(reflector),
    new HttpExceptionFilter(reflector),
    new APIExceptionFilter(reflector),
  );

  app.useGlobalInterceptors(
    new ClassSerializerInterceptor(reflector),
    new ResponseFormatInterceptor(),
  );

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY,
      transform: true,
      dismissDefaultMessages: true,
      exceptionFactory: (errors) => new UnprocessableEntityException(errors),
    }),
  );

  app.use(expressCtx);

  const configService = app.select(SharedModule).get(ApiConfigService);
  app.useLogger(configService.logLevels);

  // Starts listening for shutdown hooks
  if (!configService.isDevelopment) {
    app.enableShutdownHooks();
  }

  const port = configService.appConfig.port;
  await app.listen(port);

  console.info(`server running on ${await app.getUrl()}`);

  return app;
}

void bootstrap();
