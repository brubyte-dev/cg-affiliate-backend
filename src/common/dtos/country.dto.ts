import { CountryEntity } from '../entities/country.entity';
import { Expose } from 'class-transformer';

export class CountryDto {
  @Expose()
  public readonly id: string;

  @Expose()
  public readonly name: string;

  @Expose()
  public readonly code: string;

  @Expose()
  public readonly alpha2Code: string;

  @Expose()
  public readonly phonecode: string;

  @Expose()
  public readonly icon?: string;

  public constructor(values: CountryDto) {
    Object.assign(this, values);
  }

  public static createFromEntity(entity: CountryEntity): CountryDto {
    return new CountryDto({
      id: entity.id,
      name: entity.name,
      code: entity.code,
      alpha2Code: entity.code2,
      phonecode: entity.phonecode,
      icon: entity.icon,
    });
  }
}
