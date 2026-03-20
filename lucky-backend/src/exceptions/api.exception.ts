import { BadRequestException } from '@nestjs/common';

export class APIException extends BadRequestException {
  constructor(error?: string) {
    super(error);
  }
}
