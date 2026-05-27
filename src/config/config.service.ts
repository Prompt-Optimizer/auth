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
  notification: {
    url: string;
    exchange: {
      name: string;
      type: string;
    };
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
    this.notification = {
      url: nestConfigService.get('RMQ_SHARED_URL')!,
      exchange: {
        name: nestConfigService.get('RMQ_NOTIFICATION_EXCHANGE_NAME')!,
        type: nestConfigService.get('RMQ_NOTIFICATION_EXCHANGE_TYPE') ?? 'topic',
      },
    };
  }
}
