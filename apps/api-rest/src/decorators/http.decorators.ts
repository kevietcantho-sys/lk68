import {
  applyDecorators,
  SetMetadata,
  UseGuards,
} from '@nestjs/common';
import { RolesGuard } from 'src/guards/roles.guard';

import { RoleType } from '../constants/RoleType';
import { AuthGuard } from '../guards/auth.guard';
import { PublicRoute } from './public-route.decorator';

export function AuthAdmin(
  roles: RoleType[] = [RoleType.ADMIN],
  options?: Partial<{ public: boolean }>,
): MethodDecorator {
  const isPublicRoute = options?.public;

  return applyDecorators(
    SetMetadata('roles', roles),
    UseGuards(AuthGuard({ public: isPublicRoute }), RolesGuard),
    // UseInterceptors(AuthUserInterceptor),
    PublicRoute(isPublicRoute),
  );
}

export function Auth(
  roles: RoleType[] = [RoleType.USER],
  options?: Partial<{ public: boolean }>,
): MethodDecorator {
  const isPublicRoute = options?.public;

  return applyDecorators(
    SetMetadata('roles', roles),
    UseGuards(AuthGuard({ public: isPublicRoute }), RolesGuard),
    // UseInterceptors(AuthUserInterceptor),
    PublicRoute(isPublicRoute),
  );
}
