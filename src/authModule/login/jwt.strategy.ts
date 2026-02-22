import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { CreateUserService } from '../signup/auth.service';

interface JwtPayload {
  id: string;
  email: string;
  firstName: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private readonly createUserService: CreateUserService) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET || 'default-secret-key',
    });
  }

  // по заданию, payload должен содержать id firstname и email
  private validatePayloadStructure(payload: JwtPayload) {
    return (
      payload && 'id' in payload && 'email' in payload && 'firstName' in payload
    );
  }

  async validate(payload: JwtPayload) {
    if (!this.validatePayloadStructure(payload)) {
      throw new UnauthorizedException('Payload is not of valid structure');
    }

    const user = await this.createUserService.findByEmail(payload.email);
    if (!user) throw new UnauthorizedException('User not found');

    return {
      id: payload.id,
      email: payload.email,
      firstName: payload.firstName,
    };
  }
}
