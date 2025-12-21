import { Injectable } from '@nestjs/common';
import { ConfigService as NestConfigService } from '@nestjs/config';

@Injectable()
export class ConfigService {
  port: number;
  mongo: {
    uri: string;
  };

  constructor(private readonly nestConfigService: NestConfigService) {
    this.port = this.nestConfigService.get('PORT') ?? 3000;
    this.mongo = {
      uri: this.nestConfigService.get('MONGO_URI')!,
    };
  }
}
