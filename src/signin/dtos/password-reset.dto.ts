import { IsEmail, IsNotEmpty, IsString, Validate } from 'class-validator';
import { PasswordMatchConstraint } from '../../common/validator/password-match.validator';

export class PasswordResetDto {
  @IsEmail()
  public readonly email: string;

  @IsString()
  @IsNotEmpty()
  public readonly token: string;

  @IsString()
  @IsNotEmpty()
  public readonly password: string;

  @IsString()
  @IsNotEmpty()
  @Validate(PasswordMatchConstraint)
  public readonly confirmPassword: string;
}
