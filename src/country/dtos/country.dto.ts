import { Expose, plainToInstance } from 'class-transformer';
import { IsOptional, IsString } from 'class-validator';
import { CountryEntity } from '../../common/entities/country.entity';

export class CountryDto {
  @Expose()
  @IsString()
  public readonly id: string;

  @Expose()
  @IsString()
  public readonly name: string;

  @Expose()
  @IsString()
  public readonly code: string;

  @Expose()
  @IsString()
  public readonly code2: string;

  @Expose()
  @IsString()
  public readonly phonecode: string;

  @Expose()
  @IsString()
  @IsOptional()
  public readonly icon?: string | null;

  public constructor(values: Partial<CountryDto>) {
    Object.assign(this, plainToInstance(CountryDto, values));
  }

  public static createFromEntity(entity: CountryEntity): CountryDto {
    return new CountryDto({
      id: entity.id,
      name: entity.name,
      code: entity.code,
      code2: entity.code2,
      phonecode: entity.phonecode,
      icon: entity.icon,
    });
  }
}
