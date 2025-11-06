import { ConfigModule, ConfigService } from '@nestjs/config';
import configuration, { Config } from '../config';
import { CountryEntity } from '../../src/common/entities/country.entity';
import { CountrySeeder } from './country.seeder';
import { Module } from '@nestjs/common';
import { SeederService } from './seeder.service';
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
        autoLoadEntities: true,
        logging: ['error', 'warn', 'info', 'log'], // Enable minimal logging for CLI
        synchronize: true,
      }),
      inject: [ConfigService],
    }),
    TypeOrmModule.forFeature([CountryEntity]),
  ],
  providers: [SeederService, CountrySeeder],
})
export class CliModule {}
