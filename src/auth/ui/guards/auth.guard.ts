import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { JwtService } from '@nestjs/jwt';
import { FastifyReply, FastifyRequest } from 'fastify';

import { AuthHttpService } from '@app/auth/infrastructure/auth-http.service';
import { AuthService } from '@app/auth/services/auth.service';
import { JwtPayload } from '@app/auth/types/jwt-payload.interface';
import { IS_PUBLIC_KEY } from '@app/common/decorators/public.decorator';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
    private readonly authService: AuthService,
    private readonly reflector: Reflector,
    private readonly authHttpService: AuthHttpService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) return true;

    const request = context.switchToHttp().getRequest<FastifyRequest>();
    const response = context.switchToHttp().getResponse<FastifyReply>();

    const { accessToken, refreshToken } = this.extractTokenFromCookies(request);
    if (!accessToken) {
      throw new UnauthorizedException();
    }
    try {
      const payload = await this.jwtService.verifyAsync<JwtPayload>(accessToken);
      request['user_id'] = payload.sub;
    } catch (err) {
      if (!refreshToken) {
        throw new UnauthorizedException();
      }
      request['user_id'] = await this.refreshTokens(accessToken, refreshToken, response);
    }
    return true;
  }

  private async refreshTokens(accessToken: string, refreshToken: string, response: FastifyReply): Promise<string> {
    try {
      const {
        userId,
        accessToken: newAccessToken,
        refreshToken: newRefreshToken,
      } = await this.authService.refreshTokens(accessToken, refreshToken);

      this.authHttpService.setAuthCookies(response, { accessToken: newAccessToken, refreshToken: newRefreshToken });

      return userId;
    } catch (err) {
      throw new UnauthorizedException();
    }
  }

  private extractTokenFromCookies(request: FastifyRequest): {
    accessToken: string | undefined;
    refreshToken: string | undefined;
  } {
    return {
      accessToken: request.cookies['access_token'],
      refreshToken: request.cookies['refresh_token'],
    };
  }
}
