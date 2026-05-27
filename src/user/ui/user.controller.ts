import { Body, Controller, Get, Param, Patch } from '@nestjs/common';

import { User } from '@app/common/decorators/get-user.decorator';
import { Public } from '@app/common/decorators/public.decorator';

import { UserService } from '../services/user.service';

import { InternalUserResponseDto } from './dto/internal-user.response.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { UserResponseDto } from './dto/user.response.dto';
import { UserMapper } from './mappers/user.mapper';

@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get('/me')
  async getMe(@User() userId: string): Promise<UserResponseDto> {
    const user = await this.userService.findById(userId);
    return UserMapper.toResponse(user);
  }

  @Patch()
  async updateUser(@User() userId: string, @Body() updateUserDto: UpdateUserDto): Promise<void> {
    await this.userService.update(userId, updateUserDto);
  }

  @Public()
  @Get('/internal/:id')
  async getInternalUser(@Param('id') id: string): Promise<InternalUserResponseDto> {
    const user = await this.userService.findById(id);
    return { email: user.email, name: user.name };
  }
}
