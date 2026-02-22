// auth/strategies/local.strategy.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-local';
import { CreateUserService } from './auth.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class LocalStrategy extends PassportStrategy(Strategy) {
  constructor(private createUserService: CreateUserService) {
    super({
      usernameField: 'email',
    });
  }

  async validate(email: string, password: string): Promise<any> {
    // Ищем пользователя по email
    const user = await this.createUserService.findByEmail(email);

    if (!user) {
      throw new UnauthorizedException(`user with email ${email} not found`);
    }

    // Проверяем пароль
    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Wrong email or password');
    }
    const { password: _, ...userWithoutPassword } = user.toObject();

    return userWithoutPassword;
  }
}
