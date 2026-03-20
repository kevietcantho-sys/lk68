import { ApiConfigService } from 'src/shared/api-config.service';
import { Injectable, Logger } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { RoleType } from "src/constants/RoleType";
import { TokenType } from "src/constants/TokenType";
import { InjectRedis } from '@liaoliaots/nestjs-redis';
import Redis from 'ioredis';

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);
  private readonly tokenCacheTtl = 6 * 60 * 60;
  private getAuthTokenCacheKey = (role: RoleType, id: number): string => `auth:token:${role}:${id}`;

  constructor(
    private jwtService: JwtService,
    private configService: ApiConfigService,
    @InjectRedis()
    private readonly redis: Redis,
  ) { }

  async createAccessToken(data: {
    role: RoleType;
    userId: number;
  }) {
    const accessToken = await this.jwtService.signAsync({
      userId: data.userId,
      type: TokenType.ACCESS_TOKEN,
      role: data.role,
    });

    await this.cacheAccessToken(data.role, data.userId, accessToken);

    return {
      expiresIn: this.configService.jwtConfig.signOptions.expiresIn,
      accessToken,
    };
  }

  private async cacheAccessToken(role: RoleType, userId: number, token: string) {
    const cacheKey = this.getAuthTokenCacheKey(role, userId);
    try {
      await this.redis.set(cacheKey, token, 'EX', this.tokenCacheTtl);
    } catch (error) {
      this.logger.error(
        `Failed to cache access token for ${role}#${userId}: ${error?.message || error}`,
      );
      throw error;
    }
  }

  async getCachedAccessToken(role: RoleType, userId: number): Promise<string | null> {
    return this.redis.get(this.getAuthTokenCacheKey(role, userId));
  }

  async refreshCachedAccessToken(role: RoleType, userId: number): Promise<void> {
    await this.redis.expire(this.getAuthTokenCacheKey(role, userId), this.tokenCacheTtl);
  }
}
