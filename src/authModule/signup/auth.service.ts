import { Injectable, ConflictException } from '@nestjs/common';
import { UserDocument, User } from './schemas/signup.schema';
import { Model, Connection } from 'mongoose';
import { TUser } from './auth.types';
import { InjectModel, InjectConnection } from '@nestjs/mongoose';
import type { CreateUserDto } from './dto/create-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class CreateUserService {
  constructor(
    @InjectModel(User.name) private UserModel: Model<UserDocument>,
    @InjectConnection() private connection: Connection,
  ) {}

  public async createUser(
    user: CreateUserDto,
  ): Promise<Omit<TUser, 'password'>> {
    try {
      const existingUser = await this.findByEmail(user.email);

      if (existingUser) {
        if (existingUser.email === user.email) {
          throw new ConflictException(
            'Пользователь с таким email уже существует',
          );
        }
      }

      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash(user.password, saltRounds);

      const newUser = new this.UserModel({
        ...user,
        password: hashedPassword,
      });

      const savedUser = await newUser.save();

      const { password: _, ...userWithoutPassword } = savedUser.toObject();

      return userWithoutPassword;
    } catch (error) {
      throw new ConflictException('error occured', error);
    }
  }

  public async findByEmail(email: string) {
    const user = await this.UserModel.findOne({ email }).exec();

    return user;
  }

  public getUsers(): Promise<UserDocument[]> {
    return this.UserModel.find().select('-password').exec();
  }
}
