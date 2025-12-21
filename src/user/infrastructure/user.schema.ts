import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema()
export class User {
  @Prop({ required: true, unique: true })
  email: string;

  @Prop()
  name: string;

  @Prop()
  password: string;

  @Prop({ default: false })
  is_confirmed: boolean;

  @Prop({ required: false })
  avatar_url?: string;
}

export const UserSchema = SchemaFactory.createForClass(User);
