import { ConfigModule, ConfigService } from '@nestjs/config';
import configuration, { Config } from './config';
import { AffiliateModule } from './affiliate/affiliate.module';
import { AuthModule } from './auth/auth.module';
import { CountryModule } from './country/country.module';
import { CustomNamingStrategy } from './strategy.orm';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { HealthModule } from './health/health.module';
import { Module } from '@nestjs/common';
import { ResendModule } from './resend/resend.module';
import { SigninModule } from './signin/signin.module';
import { SignupModule } from './signup/signup.module';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [configuration],
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService<Config>) => ({
        type: 'postgres',
        host: configService.get('database.host', { infer: true })!,
        port: configService.get('database.port', { infer: true })!,
        username: configService.get('database.username', { infer: true })!,
        password: configService.get('database.password', { infer: true })!,
        database: configService.get('database.database', { infer: true })!,
        entities: [__dirname + '/**/*.entity.{ts,js}'],
        subscribers: [__dirname + '/**/*-entity.subscriber.{ts,js}'],
        namingStrategy: new CustomNamingStrategy(),
        autoLoadEntities: true,
        logging: false,
        synchronize: process.env.NODE_ENV !== 'production',
      }),
      inject: [ConfigService],
    }),
    EventEmitterModule.forRoot(),
    HealthModule,
    AuthModule,
    SigninModule,
    SignupModule,
    AffiliateModule,
    ResendModule,
    CountryModule,
  ],
})
export class AppModule {}
