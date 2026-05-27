import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import argon2 from 'argon2';

import { NotificationPublisher } from '@app/auth/infrastructure/notification.publisher';
import { GoogleService } from '@app/auth/services/google.service';
import { JwtPayload } from '@app/auth/types/jwt-payload.interface';
import { Tokens } from '@app/auth/types/tokens.interface';
import { SignInDto } from '@app/auth/ui/dto/sign-in.dto';
import { SignUpDto } from '@app/auth/ui/dto/sign-up.dto';
import { UserNotFoundException } from '@app/common/exceptions';
import { InvalidPasswordException } from '@app/common/exceptions/invalid-password.exception';
import { InvalidTokensException } from '@app/common/exceptions/invalid-tokens.exception';
import { UserExistsException } from '@app/common/exceptions/user-exists.exception';
import { ConfigService } from '@app/config/config.service';
import { UserDocument } from '@app/user/infrastructure/user.schema';
import { UserService } from '@app/user/services/user.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly configService: ConfigService,
    private readonly googleService: GoogleService,
    private readonly jwtService: JwtService,
    private readonly notificationPublisher: NotificationPublisher,
  ) {}

  async signUp(dto: SignUpDto): Promise<Tokens & { user: UserDocument }> {
    const isUserExists = await this.userService.findByEmail(dto.email).catch(() => null);
    if (isUserExists) {
      throw new UserExistsException();
    }
    const hashedPassword = await argon2.hash(dto.password);
    const user = await this.userService.create({ ...dto, password: hashedPassword });
    const payload = { sub: user._id.toString() };

    this.notificationPublisher.publishWelcomeEmail({
      userId: user._id.toString(),
      timestamp: new Date().toISOString(),
      recipient: { email: user.email, name: user.name },
    });

    return {
      ...(await this.generateTokens(payload)),
      user,
    };
  }

  async signIn(dto: SignInDto): Promise<Tokens & { user: UserDocument }> {
    const user = await this.userService.findByEmail(dto.email);
    if (!user.password || !(await argon2.verify(user.password, dto.password))) {
      throw new InvalidPasswordException();
    }
    const payload = { sub: user._id.toString() };

    return {
      ...(await this.generateTokens(payload)),
      user,
    };
  }

  async loginWithGoogle(token: string): Promise<Tokens & { user: UserDocument }> {
    const googleUser = await this.googleService.verifyToken(token);
    let user: UserDocument;
    let isNewUser = false;

    try {
      user = await this.userService.findByGoogleId(googleUser.googleId);
    } catch (err) {
      if (err instanceof UserNotFoundException) {
        user = await this.userService.create(googleUser);
        isNewUser = true;
      } else {
        throw err;
      }
    }

    if (isNewUser) {
      this.notificationPublisher.publishWelcomeEmail({
        userId: user._id.toString(),
        timestamp: new Date().toISOString(),
        recipient: { email: user.email, name: user.name },
      });
    }

    const payload = { sub: user._id.toString() };
    return {
      ...(await this.generateTokens(payload)),
      user,
    };
  }

  async verifyToken(token: string): Promise<JwtPayload> {
    try {
      return await this.jwtService.verifyAsync<JwtPayload>(token, {
        ignoreExpiration: true,
      });
    } catch (err) {
      throw new InvalidTokensException();
    }
  }

  async refreshTokens({ accessToken, refreshToken }: Partial<Tokens>): Promise<Tokens & { userId: string }> {
    if (!accessToken || !refreshToken) {
      throw new InvalidTokensException();
    }

    try {
      const accessPayload = await this.jwtService.verifyAsync<JwtPayload>(accessToken, {
        ignoreExpiration: true,
      });
      await this.jwtService.verifyAsync<JwtPayload>(refreshToken);
      const payload = { sub: accessPayload.sub };

      return {
        ...(await this.generateTokens(payload)),

        userId: accessPayload.sub,
      };
    } catch (err) {
      throw new InvalidTokensException();
    }
  }

  private async generateTokens(payload: object): Promise<Tokens> {
    return {
      accessToken: await this.jwtService.signAsync(payload),
      refreshToken: await this.jwtService.signAsync(payload, { expiresIn: this.configService.jwt.expiresInRefresh }),
    };
  }
}
