import { Injectable, LogLevel } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { isNil } from 'lodash';
import { SnakeNamingStrategy } from './snake-naming.strategy';
import { MailerOptions } from '@nestjs-modules/mailer';

@Injectable()
export class ApiConfigService {
  constructor(private configService: ConfigService) {}

  get isDevelopment(): boolean {
    return this.nodeEnv === 'development';
  }

  get isProduction(): boolean {
    return this.nodeEnv === 'production';
  }

  get isTest(): boolean {
    return this.nodeEnv === 'test';
  }

  private getNumber(key: string): number {
    const value = this.get(key);

    try {
      return Number(value);
    } catch {
      throw new Error(key + ' environment variable is not a number');
    }
  }

  private getBoolean(key: string): boolean {
    const value = this.get(key);

    try {
      return Boolean(JSON.parse(value));
    } catch {
      throw new Error(key + ' env var is not a boolean');
    }
  }

  private getString(key: string): string {
    const value = this.get(key);

    return value.replace(/\\n/g, '\n');
  }

  private get(key: string): string {
    const value = this.configService.get<string>(key);

    if (isNil(value)) {
      throw new Error(key + ' environment variable does not set');
    }

    return value;
  }

  get nodeEnv(): string {
    return this.getString('NODE_ENV');
  }

  get mysqlConfig(): TypeOrmModuleOptions {
    let entities = [
      __dirname + '/../models/**/*{.ts,.js}',
    ];

    const dbHosts = this.getString('DB_HOST').split(',').map(h => h.trim());
    const port = this.getNumber('DB_PORT');
    const username = this.getString('DB_USERNAME');
    const password = this.getString('DB_PASSWORD');
    const database = this.getString('DB_DATABASE');

    const baseConfig = {
      entities,
      type: 'mysql' as const,
      name: 'default',
      logging: this.getBoolean('DB_ENABLE_ORM_LOGS'),
      namingStrategy: new SnakeNamingStrategy(),
      autoLoadEntities: true,
    };

    // If multiple hosts, use replication
    if (dbHosts.length > 1) {
      return {
        ...baseConfig,
        replication: {
          master: {
            host: dbHosts[0],
            port,
            username,
            password,
            database,
          },
          slaves: dbHosts.slice(1).map(host => ({
            host,
            port,
            username,
            password,
            database,
          })),
        },
      };
    }

    // Single host configuration
    return {
      ...baseConfig,
      host: dbHosts[0],
      port,
      username,
      password,
      database,
    };
  }

  get jwtConfig() {
    return {
      secret: this.getString('JWT_SECRET'),
      signOptions: { expiresIn: this.getNumber('JWT_EXPIRATION_TIME') },
    };
  }

  get appConfig() {
    return {
      port: this.getString('PORT'),
      apiUrl: this.getString('API_URL'),
    };
  }

  get logLevels(): LogLevel[] {
    const defaultLevels: LogLevel[] = this.isDevelopment
      ? ['log', 'error', 'warn', 'debug', 'verbose']
      : ['log', 'error', 'warn'];
    return defaultLevels;
  }

  get awsS3() {
    return {
      region: this.getString('AWS_S3_REGION'),
      accessKeyId: this.getString('AWS_S3_ACCESS_KEY_ID'),
      secretAccessKey: this.getString('AWS_S3_SECRET_ACCESS_KEY'),
      bucket: this.getString('AWS_S3_BUCKET'),
      host: this.getString('AWS_S3_HOST'),
    };
  }

  get redisConfig() {
    return {
      config: {
        url: this.getString('REDIS_URL'),
      }
    };
  }

  get mailConfig() {
    return {
      transport: {
        host: this.getString('MAIL_HOST'),
        port: this.getString('MAIL_PORT'),
        secure: false,
        auth: {
          user: this.getString('MAIL_USERNAME'),
          pass: this.getString('MAIL_PASSWORD'),
        },
      },
      defaults: {
        from: `${this.getString('MAIL_FROM_NAME')} <${this.getString('MAIL_FROM_ADDRESS')}>`,
      },
    } as MailerOptions;
  }

  get tcliveConfig() {
    return {
      pushDomain: this.getString('TC_LIVE_PUSH_DOMAIN'),
      pullDomain: this.getString('TC_LIVE_PULL_DOMAIN'),
      appName: this.getString('TC_LIVE_APP_NAME'),
      pushKey: this.getString('TC_LIVE_PUSH_KEY'),
      pullKey: this.getString('TC_LIVE_PULL_KEY') || '',
      pushExpireHours: this.getNumber('TC_LIVE_PUSH_EXPIRE_HOURS'),
      pullExpireHours: this.getNumber('TC_LIVE_PULL_EXPIRE_HOURS'),
      liveLicenseUrl: this.getString('TC_LIVE_LICENSE_URL'),
      liveLicenseKey: this.getString('TC_LIVE_LICENSE_KEY'),
    };
  }
}
