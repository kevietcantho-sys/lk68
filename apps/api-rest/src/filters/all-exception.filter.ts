import type { ArgumentsHost, ExceptionFilter } from '@nestjs/common';
import { Catch, Logger, UnprocessableEntityException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import type { Response } from 'express';

@Catch()
export class AllExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger();

  constructor(public reflector: Reflector) {}

  catch(exception: any, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const statusCode = 500;
    const message = 'Internal server error';

    this.logger.error(exception.message, exception.stack);

    response.status(200).json({
      code: statusCode,
      msg: message,
    });
  }
}
