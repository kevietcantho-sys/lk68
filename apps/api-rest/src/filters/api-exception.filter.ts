import type { ArgumentsHost, ExceptionFilter } from '@nestjs/common';
import { Catch, HttpStatus, Logger } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Response } from 'express';
import { APIException } from 'src/exceptions';

@Catch(APIException)
export class APIExceptionFilter implements ExceptionFilter<APIException> {
  constructor(public reflector: Reflector) {}

  catch(
    exception: APIException,
    host: ArgumentsHost,
  ) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const status = HttpStatus.INTERNAL_SERVER_ERROR;

    response.status(200).json({
      code: status,
      msg: exception.message,
    });
  }
}
