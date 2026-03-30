import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { RoleType } from 'src/constants/RoleType';
import { TokenType } from 'src/constants/TokenType';
import { ApiConfigService } from 'src/shared/api-config.service';
import { AdminService } from './admin.service';
import { UserService } from './user.service';
import { Request } from 'express';
import { AuthService } from './auth.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private adminService: AdminService,
    private configService: ApiConfigService,
    private userService: UserService,
    private authService: AuthService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: configService.jwtConfig.secret,
      passReqToCallback: true,
    });
  }

  async validate(
    request: Request,
    args: {
    userId: number;
    role: RoleType;
    type: TokenType;
  }) {
    if (args.type !== TokenType.ACCESS_TOKEN) {
      throw new UnauthorizedException();
    }

    const token = ExtractJwt.fromAuthHeaderAsBearerToken()(request);
    if (!token) {
      throw new UnauthorizedException();
    }

    const cachedToken = await this.authService.getCachedAccessToken(args.role, args.userId);
    if (!cachedToken || cachedToken !== token) {
      throw new UnauthorizedException();
    }

    await this.authService.refreshCachedAccessToken(args.role, args.userId);

    let user = null;
    switch (args.role) {
      case RoleType.USER:
        user = await this.userService.getUserById(args.userId);
        break;
      case RoleType.ADMIN:
        user = await this.adminService.getAdminById(args.userId);
        break;
    }

    if (!user) {
      throw new UnauthorizedException();
    }

    if (args.role === RoleType.USER && user.is_active === 0) {
      throw new UnauthorizedException();
    }

    return user;
  }
}
