// optional-jwt-auth.guard.ts
import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class OptionalJwtAuthGuard extends AuthGuard('jwt') {
  handleRequest(err, user, info, context) {
    // 如果请求根本没带 token
    const request = context.switchToHttp().getRequest();
    const authHeader = request.headers['authorization'];

    if (!authHeader) {
      return null; // 匿名用户
    }

    // 如果有 token 但验证失败
    if (err || !user) {
      throw err || new Error(info?.message || 'Unauthorized');
    }

    return user;
  }
}
