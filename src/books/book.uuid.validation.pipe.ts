import { ParseUUIDPipe, BadRequestException } from '@nestjs/common';

export class CustomParseUUIDPipe extends ParseUUIDPipe {
  constructor() {
    super({
      version: '4',
      exceptionFactory: () => {
        return new BadRequestException({
          status: 'fail',
          message:
            'Неверный формат UUID. Ожидается формат: xxxxxxxx-xxxx-4xxx-xxxx-xxxxxxxxxxxx',
          error: 'BadRequestException',
          statusCode: 400,
        });
      },
    });
  }
}
