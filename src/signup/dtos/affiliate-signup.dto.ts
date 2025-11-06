import {
  IsBoolean,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUUID,
  Validate,
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ name: 'PasswordMatch', async: false })
export class PasswordMatchConstraint implements ValidatorConstraintInterface {
  public validate(confirmPassword: string, args: ValidationArguments): boolean {
    const obj = args.object as AffiliateSignupDto;
    return confirmPassword === obj.password;
  }

  public defaultMessage(): string {
    return 'Password and confirm password do not match';
  }
}

export class AffiliateSignupDto {
  @IsString()
  @IsNotEmpty()
  public readonly name: string;

  @IsEmail()
  @IsNotEmpty()
  public readonly email: string;

  @IsUUID()
  @IsNotEmpty()
  public readonly countryId: string;

  @IsString()
  @IsOptional()
  public readonly region?: string;

  @IsString()
  @IsNotEmpty()
  public readonly password: string;

  @IsString()
  @IsNotEmpty()
  @Validate(PasswordMatchConstraint)
  public readonly confirmPassword: string;

  @IsBoolean()
  @IsNotEmpty()
  public readonly isAgreed: boolean;

  public constructor(values: AffiliateSignupDto) {
    return Object.assign(this, values);
  }
}
