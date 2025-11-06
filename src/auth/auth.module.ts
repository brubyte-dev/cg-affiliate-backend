import { APP_GUARD } from '@nestjs/core';
import { AuthGuard } from './auth.guard';
import { AuthService } from './auth.service';
import { Config } from '../config';
import { ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { Module } from '@nestjs/common';

@Module({
  imports: [
    JwtModule.registerAsync({
      global: true,
      useFactory: (configService: ConfigService<Config>) => ({
        secret: configService.get('auth.secret', { infer: true })!,
        signOptions: { expiresIn: 300 },
        verifyOptions: {
          algorithms: ['HS256'],
          issuer: configService.get('auth.issuer', { infer: true })!,
          maxAge: 300,
        },
      }),
      inject: [ConfigService],
    }),
  ],
  providers: [
    {
      provide: APP_GUARD,
      useExisting: AuthGuard,
    },
    AuthGuard,
    AuthService,
  ],
  exports: [AuthService],
})
export class AuthModule {}
