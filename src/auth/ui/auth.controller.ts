import { Body, Controller, HttpCode, HttpStatus, Post, Res } from '@nestjs/common';
import * as Fastify from 'fastify';

import { AuthService } from '@app/auth/services/auth.service';
import { AuthHttpService } from '@app/auth/ui/auth-http.service';
import { SignInDto } from '@app/auth/ui/dto/sign-in.dto';
import { SignUpDto } from '@app/auth/ui/dto/sign-up.dto';
import { Public } from '@app/common/decorators/public.decorator';
import { UserResponseDto } from '@app/user/ui/dto/user.response.dto';
import { UserMapper } from '@app/user/ui/mappers/user.mapper';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly authHttpService: AuthHttpService,
  ) {}

  @Public()
  @Post('sign-up')
  async signUp(
    @Body() signUpDto: SignUpDto,
    @Res({ passthrough: true }) response: Fastify.FastifyReply,
  ): Promise<UserResponseDto> {
    const data = await this.authService.signUp(signUpDto);

    this.authHttpService.setAuthCookies(response, data);

    return UserMapper.toResponse(data.user);
  }

  @Public()
  @HttpCode(HttpStatus.OK)
  @Post('sign-in')
  async signIn(
    @Body() signInDto: SignInDto,
    @Res({ passthrough: true }) response: Fastify.FastifyReply,
  ): Promise<UserResponseDto> {
    const data = await this.authService.signIn(signInDto);

    this.authHttpService.setAuthCookies(response, data);

    return UserMapper.toResponse(data.user);
  }
}
