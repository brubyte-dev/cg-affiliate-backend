import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class VerifyEmailDto {
  @IsEmail()
  @IsNotEmpty()
  public readonly email: string;

  @IsString()
  @IsNotEmpty()
  public readonly token: string;

  public constructor(values: VerifyEmailDto) {
    return Object.assign(this, values);
  }
}
