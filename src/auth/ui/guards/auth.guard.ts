import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { FastifyRequest } from 'fastify';

import { TokenType } from '@app/auth/enums/token-type.enum';
import { AuthService } from '@app/auth/services/auth.service';
import { IS_PUBLIC_KEY } from '@app/common/decorators/public.decorator';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly authService: AuthService,
    private readonly reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this.reflector.getAllAndOverride<boolean>(IS_PUBLIC_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) return true;

    const request = context.switchToHttp().getRequest<FastifyRequest>();

    const accessToken = request.cookies[TokenType.ACCESS_TOKEN];
    if (!accessToken) {
      throw new UnauthorizedException();
    }

    const payload = await this.authService.verifyToken(accessToken);
    request['user_id'] = payload.sub;

    return true;
  }
}
