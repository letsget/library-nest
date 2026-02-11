import { Global, Module } from '@nestjs/common';
import { CreateUserService } from './auth.service';
import { AuthController } from './auth.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { SignupSchema, User } from './schemas/signup.schema';
import { LoginModule } from '../login/login.module'; // Импортируем LoginModule

@Global()
@Module({
  imports: [
    MongooseModule.forFeature([{ name: User.name, schema: SignupSchema }]),
    LoginModule, // ← LoginUserService будет доступен
  ],
  controllers: [AuthController],
  providers: [CreateUserService],
  exports: [CreateUserService],
})
export class AuthModule {}
