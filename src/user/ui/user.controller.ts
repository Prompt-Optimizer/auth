import { Body, Controller, Get, Patch } from '@nestjs/common';

import { UserService } from '../services/user.service';

import { UpdateUserDto } from './dto/update-user.dto';
import { UserResponseDto } from './dto/user.response.dto';
import { UserMapper } from './mappers/user.mapper';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('/me')
  // TODO add decorator for getting userId
  async getMe(userId: string): Promise<UserResponseDto> {
    const user = await this.userService.findById(userId);
    return UserMapper.toResponse(user);
  }

  @Patch()
  async updateUser(userId: string, @Body() updateUserDto: UpdateUserDto): Promise<void> {
    await this.userService.update(userId, updateUserDto);
  }
}
