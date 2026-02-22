import { Module } from '@nestjs/common';
import { LoginUserService } from './login.service';
import { JwtStrategy } from './jwt.strategy';
import { LoginController } from './login.controller';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET,
      signOptions: {
        expiresIn: '1h',
      },
    }),
    ConfigModule.forRoot(),
  ],
  controllers: [LoginController],
  providers: [LoginUserService, JwtStrategy],
  exports: [JwtStrategy],
})
export class LoginModule {}
