import { CountryDto } from './dtos/country.dto';
import { CountryEntity } from '../common/entities/country.entity';
import { EntityManager } from 'typeorm';
import { InjectEntityManager } from '@nestjs/typeorm';
import { Injectable } from '@nestjs/common';

@Injectable()
export class CountryService {
  public constructor(
    @InjectEntityManager()
    private readonly _entityManager: EntityManager,
  ) {}

  public async findAll(): Promise<Array<CountryDto>> {
    const countryRepository = this._entityManager.getRepository(CountryEntity);
    const countries = await countryRepository.find();
    return countries.map((country) => CountryDto.createFromEntity(country));
  }
}
