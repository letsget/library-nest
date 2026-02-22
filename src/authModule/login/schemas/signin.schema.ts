import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';

export type SigninDocument = Signin & Document;

@Schema()
export class Signin {
  @Prop({ required: true })
  public email: string;

  @Prop({ required: true })
  public password: string;
}

export const SigninSchema = SchemaFactory.createForClass(Signin);
