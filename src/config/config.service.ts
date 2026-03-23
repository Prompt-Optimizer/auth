import { Injectable } from '@nestjs/common';
import { ConfigService as NestConfigService } from '@nestjs/config';

@Injectable()
export class ConfigService {
  port: number;
  mongo: {
    uri: string;
  };
  jwt: {
    secret: string;
    expiresInAccess: number;
    expiresInRefresh: number;
  };
  google: {
    clientId: string;
  };

  constructor(private readonly nestConfigService: NestConfigService) {
    this.port = nestConfigService.get('PORT') ?? 3000;
    this.mongo = {
      uri: nestConfigService.get('MONGO_URI')!,
    };
    this.jwt = {
      secret: nestConfigService.get('JWT_SECRET')!,
      expiresInAccess: nestConfigService.get('JWT_EXPIRES_ACCESS')!,
      expiresInRefresh: nestConfigService.get('JWT_EXPIRES_REFRESH')!,
    };
    this.google = {
      clientId: nestConfigService.get('GOOGLE_CLIENT_ID')!,
    };
  }
}
