import { CreateUserService } from '../signup/auth.service';
import {
  NotFoundException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { TTokenPayload } from './login.types';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';

@Injectable()
export class LoginUserService {
  secret: string;
  constructor(
    private jwtService: JwtService,
    private configService: ConfigService,
    private readonly createUserService: CreateUserService,
  ) {
    this.secret = this.configService.get<string>('JWT_SECRET') as string;
  }

  createToken(payload: any) {
    return this.jwtService.signAsync(payload, {
      secret: this.secret,
    });
  }

  public async loginUser(
    email: string,
    password: string,
  ): Promise<TTokenPayload> {
    const user = await this.createUserService.findByEmail(email);

    if (!user) {
      throw new NotFoundException('user with credentials not found');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new UnauthorizedException('Неверный email или пароль');
    }

    const token = await this.createToken({
      id: user._id,
      email: user.email,
      firstName: user.firstName,
    });

    return { token };
  }
}
