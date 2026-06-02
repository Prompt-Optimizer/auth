import { Injectable } from '@nestjs/common';
import { FastifyReply, FastifyRequest } from 'fastify';

import { TokenType } from '@app/auth/enums/token-type.enum';
import { Tokens } from '@app/auth/types/tokens.interface';

@Injectable()
export class AuthHttpService {
  setAuthCookies(response: FastifyReply, tokens: Tokens): void {
    response.setCookie(TokenType.ACCESS_TOKEN, tokens.accessToken, { httpOnly: true, path: '/', secure: 'auto' });
    response.setCookie(TokenType.REFRESH_TOKEN, tokens.refreshToken, {
      httpOnly: true,
      path: '/api/v1/auth/refresh',
      secure: 'auto',
    });
  }

  clearAuthCookies(response: FastifyReply): void {
    response.clearCookie(TokenType.ACCESS_TOKEN, { path: '/', secure: 'auto' });
    response.clearCookie(TokenType.REFRESH_TOKEN, { path: '/api/v1/auth/refresh', secure: 'auto' });
  }

  getAuthCookies(request: FastifyRequest): Partial<Tokens> {
    return {
      accessToken: request.cookies[TokenType.ACCESS_TOKEN],
      refreshToken: request.cookies[TokenType.REFRESH_TOKEN],
    };
  }
}
