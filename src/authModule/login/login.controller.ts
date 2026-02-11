import { Body, Controller, Post } from '@nestjs/common';
import { LoginUserService } from './login.service';
import type { LoginUserDto } from './dto/login.user.dto';
import type { TTokenPayload } from './login.types';

@Controller('login')
export class LoginController {
  constructor(private readonly loginService: LoginUserService) {}

  @Post()
  async loginUser(@Body() body: LoginUserDto): Promise<TTokenPayload> {
    const { email, password } = body;
    return this.loginService.loginUser(email, password);
  }
}
