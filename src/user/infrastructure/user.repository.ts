import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { UserParams } from '../types/user-params.type';

import { User, UserDocument } from './user.schema';

@Injectable()
export class UserRepository {
  constructor(@InjectModel(User.name) private model: Model<User>) {}

  create(data: UserParams): Promise<UserDocument> {
    return this.model.create(data);
  }

  async findByEmail(email: string): Promise<UserDocument | null> {
    return this.model
      .findOne({
        email: email,
      })
      .exec();
  }

  async findById(id: string): Promise<UserDocument | null> {
    return this.model.findById(id).exec();
  }

  async update(id: string, data: Partial<Omit<UserParams, 'email' | 'password'>>): Promise<void> {
    await this.model.updateOne({ _id: id }, data).exec();
  }
}
