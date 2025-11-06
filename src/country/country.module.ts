import { CountryController } from './country.controller';
import { CountryService } from './country.service';
import { Module } from '@nestjs/common';

@Module({
  controllers: [CountryController],
  providers: [CountryService],
  exports: [CountryService],
})
export class CountryModule {}
