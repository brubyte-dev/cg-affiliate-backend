import * as bcrypt from 'bcryptjs';
import {
  AffiliateEntity,
  AffiliateStatus,
} from '../common/entities/affiliate.entity';
import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
} from '@nestjs/common';
import { EntityManager, IsNull, MoreThan } from 'typeorm';
import { AffiliateSignupDto } from './dtos/affiliate-signup.dto';
import { ApiResponseDto } from '../common/dtos/api-response.dto';
import { Config } from '../config';
import { ConfigService } from '@nestjs/config';
import { CountryEntity } from '../common/entities/country.entity';
import { ResendService } from '../resend/resend.service';
import { VerificationTokenEntity } from '../common/entities/verification-token.entity';
import { VerifyEmailDto } from './dtos/verify-email.dto';
import { v4 } from 'uuid';

@Injectable()
export class SignupService {
  private _logger = new Logger(SignupService.name);

  public constructor(
    private _entityManager: EntityManager,
    private _resendService: ResendService,
    private _configService: ConfigService<Config>,
  ) {}

  public async signup(signupDto: AffiliateSignupDto): Promise<ApiResponseDto> {
    this._logger.log(`Signing up user with email: ${signupDto.email}`);

    if (!signupDto.isAgreed) {
      throw new ConflictException(
        'You must agree to the terms and conditions to sign up.',
      );
    }

    const existingUser = await this._entityManager.findOne(AffiliateEntity, {
      where: { email: signupDto.email },
    });

    if (existingUser) {
      throw new ConflictException(
        `Affiliate with email ${signupDto.email} already exists.`,
      );
    }

    const country = await this._entityManager.findOne(CountryEntity, {
      where: { id: signupDto.countryId },
    });

    if (!country) {
      throw new BadRequestException(
        `Country with ID ${signupDto.countryId} does not exist.`,
      );
    }

    return await this._entityManager.transaction(
      async (transactionalEntityManager) => {
        const createAffiliate = transactionalEntityManager.create(
          AffiliateEntity,
          {
            name: signupDto.name,
            email: signupDto.email,
            country: { id: signupDto.countryId },
            region: signupDto.region,
            password: await bcrypt.hash(signupDto.password, 10),
            affiliateStatus: AffiliateStatus.INACTIVE,
          },
        );

        await transactionalEntityManager.save(createAffiliate);
        this._logger.log(
          `Affiliate with email ${signupDto.email} created successfully with ID: ${createAffiliate.id}`,
        );

        //create email verification random string token
        const token = v4();
        const createOtp = transactionalEntityManager.create(
          VerificationTokenEntity,
          {
            email: signupDto.email,
            token: token,
            expiresAt: new Date(Date.now() + 60 * 60 * 1000), // Expires in 60 minutes
          },
        );
        await transactionalEntityManager.save(createOtp);
        this._logger.log(
          `Verification token created for ${signupDto.email} ${token}`,
        );

        //send verification email
        await this._resendService.sendVerifySignUpEmail(
          signupDto.email,
          signupDto.name,
          token,
        );

        return new ApiResponseDto(
          `Please verify your email to complete registration.`,
        );
      },
    );
  }

  public async verifyEmail(
    verifyEmailDto: VerifyEmailDto,
  ): Promise<ApiResponseDto> {
    this._logger.log(`Verifying OTP for: ${verifyEmailDto.email}`);

    const findToken = await this._entityManager.findOne(
      VerificationTokenEntity,
      {
        where: {
          email: verifyEmailDto.email,
          token: verifyEmailDto.token,
          expiresAt: MoreThan(new Date()),
          usedAt: IsNull(),
        },
      },
    );

    if (!findToken) {
      throw new BadRequestException('Invalid or expired verification token.');
    }

    await this._entityManager.update(VerificationTokenEntity, findToken.id, {
      usedAt: new Date(),
    });

    await this._entityManager.update(
      AffiliateEntity,
      { email: verifyEmailDto.email },
      {
        affiliateStatus: AffiliateStatus.ACTIVE,
      },
    );

    return new ApiResponseDto('Email verified successfully.');
  }
}
