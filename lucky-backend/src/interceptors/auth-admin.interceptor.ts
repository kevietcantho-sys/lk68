// import { Admin } from './../models/Admin';
// import type {
//   CallHandler,
//   ExecutionContext,
//   NestInterceptor,
// } from '@nestjs/common';
// import { Injectable } from '@nestjs/common';

// import { ContextProvider } from '../providers';

// @Injectable()
// export class AuthUserInterceptor implements NestInterceptor {
//   intercept(context: ExecutionContext, next: CallHandler) {
//     const request = context.switchToHttp().getRequest();

//     const user = <Admin>request.user;

//     return next.handle();
//   }
// }
