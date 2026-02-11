import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { CreateUserService } from './auth.service';
import type { CreateUserDto } from './dto/create-user.dto';
import { SignupSchema } from './schemas/signup.schema';
import { AuthGuard } from '../authGuard/auth.guard';
import { PublicRoute } from '../auth.meta';

@UseGuards(AuthGuard)
@Controller('signup')
export class AuthController {
  constructor(private readonly userService: CreateUserService) {}

  @Post()
  @PublicRoute()
  addUser(@Body() body: CreateUserDto): Promise<any> {
    return this.userService.createUser(body);
  }

  @Get('guest')
  @PublicRoute()
  getGuestPage() {
    return {
      message: 'This is a guest page',
    };
  }

  @Get()
  getAllUsers() {
    return this.userService.getUsers();
  }
}
