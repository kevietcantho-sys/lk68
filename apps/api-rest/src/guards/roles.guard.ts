import type { CanActivate, ExecutionContext } from '@nestjs/common';
import { Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import _ from 'lodash';
import { Admin } from 'src/models/Admin';
import { User } from 'src/models/User';

import type { RoleType } from '../constants/RoleType';
import { RoleType as RoleTypeValue } from '../constants/RoleType';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const roles = this.reflector.get<RoleType[]>('roles', context.getHandler());

    if (_.isEmpty(roles)) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;
    let role = null;
    switch (true) {
      case user instanceof User:
        role = RoleTypeValue.USER;
        break;
      case user instanceof Admin:
        role = RoleTypeValue.ADMIN;
        break;
    }

    return roles.includes(role);
  }
}
