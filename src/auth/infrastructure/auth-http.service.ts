import { Injectable } from '@nestjs/common';
import { FastifyReply } from 'fastify';

@Injectable()
export class AuthHttpService {
  setAuthCookies(response: FastifyReply, tokens: { accessToken: string; refreshToken: string }): void {
    response.setCookie('access_token', tokens.accessToken, { httpOnly: true, path: '/' });
    response.setCookie('refresh_token', tokens.refreshToken, { httpOnly: true, path: '/' });
  }
}
