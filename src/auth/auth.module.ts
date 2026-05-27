import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { RmqModule } from '@prompt-optimizer/common-lib/rmq';

import { ConfigModule } from '@app/config/config.module';
import { ConfigService } from '@app/config/config.service';
import { UserModule } from '@app/user/user.module';

import { AuthHttpService } from './infrastructure/auth-http.service';
import { AUTH_NOTIFICATION_PUBLISHER, NotificationPublisher } from './infrastructure/notification.publisher';
import { AuthService } from './services/auth.service';
import { GoogleService } from './services/google.service';
import { AuthController } from './ui/auth.controller';

@Module({
  imports: [
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        global: true,
        secret: configService.jwt.secret,
        signOptions: { expiresIn: configService.jwt.expiresInAccess },
      }),
      inject: [ConfigService],
    }),
    RmqModule.registerAsync({
      imports: [ConfigModule],
      token: AUTH_NOTIFICATION_PUBLISHER,
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        url: config.notification.url,
        exchange: config.notification.exchange,
      }),
    }),
    UserModule,
    ConfigModule,
  ],
  providers: [AuthService, AuthHttpService, GoogleService, NotificationPublisher],
  controllers: [AuthController],
})
export class AuthModule {}
