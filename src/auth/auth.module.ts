import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { JwtModule } from '@nestjs/jwt';

import { AuthHttpService } from '@app/auth/infrastructure/auth-http.service';
import { AuthGuard } from '@app/auth/ui/guards/auth.guard';
import { ConfigModule } from '@app/config/config.module';
import { ConfigService } from '@app/config/config.service';
import { UserModule } from '@app/user/user.module';

import { AuthService } from './services/auth.service';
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
    UserModule,
    ConfigModule,
  ],
  providers: [
    AuthService,
    AuthHttpService,
    {
      provide: APP_GUARD,
      useClass: AuthGuard,
    },
  ],
  controllers: [AuthController],
})
export class AuthModule {}
