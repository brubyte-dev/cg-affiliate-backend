import {
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ name: 'PasswordMatch', async: false })
export class PasswordMatchConstraint implements ValidatorConstraintInterface {
  public validate(confirmPassword: string, args: ValidationArguments): boolean {
    const obj = args.object as any;
    return confirmPassword === obj.password;
  }

  public defaultMessage(): string {
    return 'Password and confirm password do not match';
  }
}
