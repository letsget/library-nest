import { Request } from 'express';

export interface IRequestWithUser extends Request {
  user?: any;
}

export type TPayload = {
  id?: string;
  email: string;
  firstName: string;
  secret: string;
  expiresIn: number | undefined;
};

export type TTokenPayload = {
  token: string;
};
