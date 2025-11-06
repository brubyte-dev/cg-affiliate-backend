import * as bcrypt from 'bcryptjs';
import {
  AffiliateEntity,
  AffiliateStatus,
} from '../common/entities/affiliate.entity';
import { AuthService, RefreshTokenPayload } from '../auth/auth.service';
import {
  BadRequestException,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { EntityManager, IsNull, MoreThan } from 'typeorm';
import { AccessTokenDto } from './dtos/access-token.dto';
import { ApiResponseDto } from '../common/dtos/api-response.dto';
import { ForgotPasswordDto } from './dtos/forgot-password.dto';
import { PasswordResetDto } from './dtos/password-reset.dto';
import { ResendService } from '../resend/resend.service';
import { SigninDto } from './dtos/signin.dto';
import { SigninResponseDto } from './dtos/signin-response.dto';
import { VerificationTokenEntity } from '../common/entities/verification-token.entity';
import { v4 } from 'uuid';

@Injectable()
export class SigninService {
  private _logger = new Logger(SigninService.name);

  public constructor(
    private _authService: AuthService,
    private _entityManager: EntityManager,
    private _resendService: ResendService,
  ) {}

  private async _generateAffiliateDto(
    account: AffiliateEntity,
  ): Promise<AccessTokenDto> {
    const tokenPair = await this._authService.generateTokenPair(account.id);

    return new AccessTokenDto({
      accessToken: tokenPair.accessToken,
      refreshToken: tokenPair.refreshToken,
    });
  }

  public async signIn(signinDto: SigninDto): Promise<SigninResponseDto> {
    this._logger.log(`Signing in an affiliate with email: ${signinDto.email}`);

    const affiliate = await this._entityManager.findOne(AffiliateEntity, {
      where: { email: signinDto.email },
    });

    if (!affiliate) {
      this._logger.warn(`No affiliate found for email: ${signinDto.email}`);
      throw new UnauthorizedException('Invalid email or password');
    }

    if (affiliate.affiliateStatus !== AffiliateStatus.ACTIVE) {
      this._logger.warn(
        `Inactive affiliate attempted sign-in: ${signinDto.email}`,
      );
      throw new UnauthorizedException('Account is not active, contact support');
    }

    const isPasswordValid = await bcrypt.compare(
      signinDto.password,
      affiliate.password,
    );

    if (!isPasswordValid) {
      this._logger.warn(
        `Invalid password attempt for email: ${signinDto.email}`,
      );
      throw new UnauthorizedException('Invalid email or password');
    }

    // Generate normal response for users without 2FA
    return this._generateAffiliateDto(affiliate);
  }

  public async refreshToken(
    refreshToken: string,
    userId: string,
  ): Promise<AccessTokenDto> {
    this._logger.log(`Refreshing token for user: ${userId}`);

    try {
      const tokenPair = await this._authService.refreshAccessToken(
        refreshToken,
        userId,
      );

      return new AccessTokenDto({
        accessToken: tokenPair.accessToken,
        refreshToken: tokenPair.refreshToken,
      });
    } catch {
      this._logger.warn(`Token refresh failed for user: ${userId}`);
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  public async verifyRefreshToken(
    refreshToken: string,
  ): Promise<RefreshTokenPayload> {
    return await this._authService.verifyRefreshToken(refreshToken);
  }

  public async forgotPassword(
    forgotPasswordDto: ForgotPasswordDto,
  ): Promise<ApiResponseDto> {
    this._logger.log(
      `Password forgot requested for email: ${forgotPasswordDto.email}`,
    );

    const affiliate = await this._entityManager.findOne(AffiliateEntity, {
      where: { email: forgotPasswordDto.email },
    });

    if (!affiliate) {
      this._logger.warn(
        `No affiliate found for email: ${forgotPasswordDto.email}`,
      );
      // If no affiliate is found, we can simply return a success message
      return new ApiResponseDto(
        'If an account with that email exists, we’ve sent password reset instructions to your inbox.',
      );
    }

    const token = v4();
    const createOtp = this._entityManager.create(VerificationTokenEntity, {
      email: forgotPasswordDto.email,
      token: token,
      expiresAt: new Date(Date.now() + 60 * 60 * 1000), // Expires in 60 minutes
    });
    await this._entityManager.save(createOtp);

    await this._resendService.sendForgotPasswordEmail(
      forgotPasswordDto.email,
      affiliate.name,
      token,
    );

    return new ApiResponseDto(
      'If an account with that email exists, we’ve sent password reset instructions to your inbox.',
    );
  }

  public async passwordReset(
    passwordResetDto: PasswordResetDto,
  ): Promise<ApiResponseDto> {
    this._logger.log(
      `Password reset attempt for email: ${passwordResetDto.email}`,
    );

    const verificationToken = await this._entityManager.findOne(
      VerificationTokenEntity,
      {
        where: {
          email: passwordResetDto.email,
          token: passwordResetDto.token,
          expiresAt: MoreThan(new Date(Date.now())),
          usedAt: IsNull(),
        },
      },
    );

    if (!verificationToken) {
      this._logger.warn(
        `Invalid or expired token for email: ${passwordResetDto.email}`,
      );
      throw new BadRequestException('Invalid or expired token');
    }
    const affiliate = await this._entityManager.findOne(AffiliateEntity, {
      where: { email: passwordResetDto.email },
    });

    if (!affiliate) {
      this._logger.warn(
        `No affiliate found for email: ${passwordResetDto.email}`,
      );
      throw new BadRequestException('Invalid email address');
    }

    affiliate.password = await bcrypt.hash(passwordResetDto.password, 12);
    await this._entityManager.save(affiliate);

    verificationToken.usedAt = new Date();
    await this._entityManager.save(verificationToken);

    return new ApiResponseDto('Password has been reset successfully.');
  }
}
