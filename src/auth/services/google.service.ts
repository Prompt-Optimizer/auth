import { Injectable } from '@nestjs/common';
import { OAuth2Client } from 'google-auth-library';

import { InvalidCredentialsTokenException } from '@app/common/exceptions';
import { randomName } from '@app/common/utils';
import { ConfigService } from '@app/config/config.service';

import { GooglePayload } from './types/google-payload.interface';

@Injectable()
export class GoogleService {
  private client: OAuth2Client;

  constructor(private configService: ConfigService) {
    this.client = new OAuth2Client(this.configService.google.clientId);
  }

  async verifyToken(token: string): Promise<GooglePayload> {
    try {
      const ticket = await this.client.verifyIdToken({
        idToken: token,
        audience: this.configService.google.clientId,
      });

      const payload = ticket.getPayload();

      if (!payload?.email) {
        throw new Error('Invalid payload');
      }

      return {
        googleId: payload.sub,
        email: payload.email,
        name: payload.name ?? randomName(),
        avatar_url: payload.picture,
        is_confirmed: payload.email_verified,
      };
    } catch (err) {
      throw new InvalidCredentialsTokenException('google');
    }
  }
}
