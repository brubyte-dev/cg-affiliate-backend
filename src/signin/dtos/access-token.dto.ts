import { Expose } from 'class-transformer';
import { IsString } from 'class-validator';

export class AccessTokenDto {
  @Expose()
  @IsString()
  public readonly accessToken: string;

  @Expose()
  @IsString()
  public refreshToken?: string;

  public constructor(values: AccessTokenDto) {
    return Object.assign(this, values);
  }
}
