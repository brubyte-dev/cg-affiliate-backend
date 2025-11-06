import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import {
  forgotPasswordApiOperation,
  passwordResetApiOperation,
  refreshTokenApiOperation,
  signinApiModels,
  signinApiOperation,
  signinApiTags,
} from './signin.swagger';
import { AccessTokenDto } from './dtos/access-token.dto';
import { ApiResponseDto } from '../common/dtos/api-response.dto';
import { ForgotPasswordDto } from './dtos/forgot-password.dto';
import { PasswordResetDto } from './dtos/password-reset.dto';
import { Public } from '../auth/decorators/public.decorator';
import { RefreshTokenDto } from './dtos/refresh-token.dto';
import { SigninDto } from './dtos/signin.dto';
import { SigninResponseDto } from './dtos/signin-response.dto';
import { SigninService } from './signin.service';

@Controller('signin')
@signinApiTags()
@signinApiModels()
export class SigninController {
  public constructor(private readonly _signinService: SigninService) {}

  @Post()
  @Public()
  @HttpCode(HttpStatus.OK)
  @signinApiOperation()
  public async signIn(
    @Body() signinDto: SigninDto,
  ): Promise<SigninResponseDto> {
    return await this._signinService.signIn(signinDto);
  }

  @Post('refresh')
  @Public()
  @HttpCode(HttpStatus.OK)
  @refreshTokenApiOperation()
  public async refreshToken(
    @Body() refreshTokenDto: RefreshTokenDto,
  ): Promise<AccessTokenDto> {
    const payload = await this._signinService.verifyRefreshToken(
      refreshTokenDto.refreshToken,
    );
    return await this._signinService.refreshToken(
      refreshTokenDto.refreshToken,
      payload.sub,
    );
  }

  @Public()
  @Post('forgot-password')
  @HttpCode(HttpStatus.OK)
  @forgotPasswordApiOperation()
  public async forgotPassword(
    @Body() forgotPasswordDto: ForgotPasswordDto,
  ): Promise<ApiResponseDto> {
    return await this._signinService.forgotPassword(forgotPasswordDto);
  }

  @Public()
  @Post('reset-password')
  @HttpCode(HttpStatus.OK)
  @passwordResetApiOperation()
  public async passwordReset(
    @Body() passwordResetDto: PasswordResetDto,
  ): Promise<ApiResponseDto> {
    return await this._signinService.passwordReset(passwordResetDto);
  }
}
