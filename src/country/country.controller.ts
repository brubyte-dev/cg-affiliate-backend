import { Controller, Get } from '@nestjs/common';
import { CountryDto } from './dtos/country.dto';
import { CountryService } from './country.service';
import { Public } from '../auth/decorators/public.decorator';

@Controller('countries')
export class CountryController {
  public constructor(private readonly _countryService: CountryService) {}

  @Public()
  @Get()
  public async findAll(): Promise<Array<CountryDto>> {
    return await this._countryService.findAll();
  }
}
