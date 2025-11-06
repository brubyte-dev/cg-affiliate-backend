import {
  IsNotEmpty,
  IsString,
  Validate,
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ name: 'PasswordMatch', async: false })
export class PasswordMatchConstraint implements ValidatorConstraintInterface {
  public validate(confirmPassword: string, args: ValidationArguments): boolean {
    const obj = args.object as ChangePasswordDto;
    return confirmPassword === obj.newPassword;
  }

  public defaultMessage(): string {
    return 'Password and confirm password do not match';
  }
}

export class ChangePasswordDto {
  @IsString()
  @IsNotEmpty()
  public readonly currentPassword: string;

  @IsString()
  @IsNotEmpty()
  public readonly newPassword: string;

  @IsString()
  @IsNotEmpty()
  @Validate(PasswordMatchConstraint)
  public readonly confirmPassword: string;

  public constructor(values: ChangePasswordDto) {
    return Object.assign(this, values);
  }
}
