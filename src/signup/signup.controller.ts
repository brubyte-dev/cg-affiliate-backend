import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import {
  signupApiModels,
  signupApiOperation,
  signupApiTags,
  verifyEmailApiOperation,
} from './signup.swagger';
import { AffiliateSignupDto } from './dtos/affiliate-signup.dto';
import { ApiResponseDto } from '../common/dtos/api-response.dto';
import { Public } from '../auth/decorators/public.decorator';
import { SignupService } from './signup.service';
import { VerifyEmailDto } from './dtos/verify-email.dto';

@Controller('signup')
@signupApiTags()
@signupApiModels()
export class SignupController {
  public constructor(private readonly _signupService: SignupService) {}

  @Public()
  @Post()
  @signupApiOperation()
  public async signup(
    @Body() signupDto: AffiliateSignupDto,
  ): Promise<ApiResponseDto> {
    return await this._signupService.signup(signupDto);
  }

  @Public()
  @Post('verify-email')
  @verifyEmailApiOperation()
  @HttpCode(HttpStatus.OK)
  public async verifyEmail(
    @Body() verifyEmailDto: VerifyEmailDto,
  ): Promise<ApiResponseDto> {
    return await this._signupService.verifyEmail(verifyEmailDto);
  }
}
