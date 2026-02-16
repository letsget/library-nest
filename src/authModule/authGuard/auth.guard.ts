import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { AuthGuard as PassportAuthGuard } from '@nestjs/passport';
import { Reflector } from '@nestjs/core';
import { IS_PUBLIC_ROUTE } from '../auth.meta';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // Проверяем, является ли роут публичным
    const isPublic = this.reflector.getAllAndOverride<boolean>(
      IS_PUBLIC_ROUTE,
      [context.getHandler(), context.getClass()],
    );

    if (isPublic) {
      return true;
    }

    try {
      const passportAuthGuard = new (PassportAuthGuard('jwt'))();
      await passportAuthGuard.canActivate(context);
      return true;

      // Если дошли до сюда, пользователь аутентифицирован
    } catch (error) {
      throw new UnauthorizedException(error);
    }
  }
}
