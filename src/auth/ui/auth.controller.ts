import { Body, Controller, Get, HttpCode, HttpStatus, Post, Req, Res } from '@nestjs/common';
import * as Fastify from 'fastify';

import { AuthHttpService } from '@app/auth/infrastructure/auth-http.service';
import { AuthService } from '@app/auth/services/auth.service';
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
    @Res({ passthrough: true }) reply: Fastify.FastifyReply,
  ): Promise<UserResponseDto> {
    const data = await this.authService.signUp(signUpDto);

    this.authHttpService.setAuthCookies(reply, data);

    return UserMapper.toResponse(data.user);
  }

  @Public()
  @HttpCode(HttpStatus.OK)
  @Post('sign-in')
  async signIn(
    @Body() signInDto: SignInDto,
    @Res({ passthrough: true }) reply: Fastify.FastifyReply,
  ): Promise<UserResponseDto> {
    const data = await this.authService.signIn(signInDto);

    this.authHttpService.setAuthCookies(reply, data);

    return UserMapper.toResponse(data.user);
  }

  @Get('verify')
  verify(@Req() request: Fastify.FastifyRequest, @Res() reply: Fastify.FastifyReply): void {
    const userId = request['user_id'] as string;

    reply.header('user-id', userId).send(HttpStatus.NO_CONTENT);
  }
}
