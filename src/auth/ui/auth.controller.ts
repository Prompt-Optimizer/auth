import { Body, Controller, Get, HttpCode, HttpStatus, Post, Req, Res, UseGuards } from '@nestjs/common';
import * as Fastify from 'fastify';

import { AuthHttpService } from '@app/auth/infrastructure/auth-http.service';
import { AuthService } from '@app/auth/services/auth.service';
import { GoogleAuthDto } from '@app/auth/ui/dto/google.dto';
import { SignInDto } from '@app/auth/ui/dto/sign-in.dto';
import { SignUpDto } from '@app/auth/ui/dto/sign-up.dto';
import { AuthGuard } from '@app/auth/ui/guards/auth.guard';
import { User } from '@app/common/decorators/get-user.decorator';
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

  @Public()
  @Post('google')
  async googleLogin(
    @Body() body: GoogleAuthDto,
    @Res({ passthrough: true }) reply: Fastify.FastifyReply,
  ): Promise<UserResponseDto> {
    const data = await this.authService.loginWithGoogle(body.token);

    this.authHttpService.setAuthCookies(reply, data);

    return UserMapper.toResponse(data.user);
  }

  @Public()
  @HttpCode(HttpStatus.NO_CONTENT)
  @Post('sign-out')
  signOut(@Res({ passthrough: true }) reply: Fastify.FastifyReply): void {
    this.authHttpService.clearAuthCookies(reply);
  }

  @Public()
  @Post('refresh')
  async refreshTokens(
    @Req() request: Fastify.FastifyRequest,
    @Res({ passthrough: true }) reply: Fastify.FastifyReply,
  ): Promise<void> {
    const tokens = this.authHttpService.getAuthCookies(request);

    const { accessToken, refreshToken } = await this.authService.refreshTokens(tokens);

    this.authHttpService.setAuthCookies(reply, { accessToken, refreshToken });
  }

  @Get('verify')
  @UseGuards(AuthGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  verify(@User() userId: string, @Res({ passthrough: true }) reply: Fastify.FastifyReply): void {
    reply.header('user-id', userId);
  }
}
