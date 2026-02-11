// auth-guard/auth.guard.ts
import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { IRequestWithUser } from '../login/login.types';
import { Reflector } from '@nestjs/core';
import * as jwt from 'jsonwebtoken';
import { IS_PUBLIC_ROUTE } from '../auth.meta';

@Injectable()
export class AuthGuard implements CanActivate {
  private readonly jwtSecret: string;

  constructor(private reflector: Reflector) {
    this.jwtSecret = process.env.JWT_SECRET || 'default-secret-key';
  }

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<IRequestWithUser>();
    console.log(this.jwtSecret);
    try {
      const isPublic = this.reflector.getAllAndOverride<boolean>(
        IS_PUBLIC_ROUTE,
        [context.getHandler(), context.getClass()],
      );

      if (isPublic) {
        return true;
      }
      // Получаем токен из заголовка
      const authHeader = request.headers.authorization;
      if (!authHeader) {
        return false;
      }

      const [schema, token] = authHeader.split(' ');

      if (schema !== 'Bearer') {
        return false;
      }

      // Парсим токен с помощью JWT
      const payload = this.parseToken(token);

      console.log('payload', payload);

      if (!payload) {
        return false;
      }

      // Сохраняем payload в request
      request.user = payload;
      return true;
    } catch (error) {
      console.error('Auth error:', error.message);
      return false;
    }
  }

  private parseToken(token: string) {
    try {
      return jwt.verify(token, this.jwtSecret);
    } catch (_) {
      throw new UnauthorizedException('Unauthorized user, please try again');
    }
  }
}
