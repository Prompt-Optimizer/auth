import { Injectable } from '@nestjs/common';

import { UserNotFoundException } from '@app/common/exceptions/user-not-found.exception';

import { UserRepository } from '../infrastructure/user.repository';
import { UserDocument } from '../infrastructure/user.schema';
import { UserParams } from '../types/user-params.type';

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  create(userParams: UserParams): Promise<UserDocument> {
    return this.userRepository.create(userParams);
  }

  async findByEmail(email: string): Promise<UserDocument> {
    const user = await this.userRepository.findByEmail(email);
    if (!user) {
      throw new UserNotFoundException(email);
    }
    return user;
  }

  async findById(id: string): Promise<UserDocument> {
    const user = await this.userRepository.findById(id);
    if (!user) {
      throw new UserNotFoundException();
    }
    return user;
  }

  async findByGoogleId(googleId: string): Promise<UserDocument> {
    const user = await this.userRepository.findByGoogle(googleId);
    if (!user) {
      throw new UserNotFoundException();
    }
    return user;
  }

  async update(id: string, data: Partial<Omit<UserParams, 'email'>>): Promise<void> {
    await this.userRepository.update(id, data);
  }
}
