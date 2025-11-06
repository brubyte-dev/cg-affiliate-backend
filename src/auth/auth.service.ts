import { Injectable, Logger, UnauthorizedException } from '@nestjs/common';
import { AffiliateEntity } from '../common/entities/affiliate.entity';
import { Config } from '../config';
import { ConfigService } from '@nestjs/config';
import { EntityManager } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { v4 as uuid } from 'uuid';

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
}

export interface RefreshTokenPayload {
  sub: string;
  tokenType: 'refresh';
  iat?: number;
  exp?: number;
}

@Injectable()
export class AuthService {
  private readonly _logger = new Logger(AuthService.name);

  public constructor(
    private readonly _configService: ConfigService<Config>,
    private readonly _jwtService: JwtService,
    private readonly _entityManager: EntityManager,
  ) {}

  private async _getAffiliateId(userId: string): Promise<string | null> {
    try {
      const affiliate = await this._entityManager.findOne(AffiliateEntity, {
        where: { id: userId },
      });
      return affiliate?.id || null;
    } catch (error) {
      // Log error but don't throw - return null to handle gracefully
      this._logger.error(
        `Error fetching affiliate ID for userId ${userId}:`,
        error,
      );
      return null;
    }
  }

  public async signJwt(id: string): Promise<string> {
    // Query database to get the actual affiliate ID
    const affiliateId = await this._getAffiliateId(id);

    const accessToken = this._jwtService.sign(
      {
        sub: affiliateId, // Use 'sub' for subject claim
        userId: affiliateId || '', // Use actual user ID from DB or empty string as fallback
        'https://api.crossguardfx.com': affiliateId,
        scopes: [].join(' '), //add allowed scope here comma separated
      },
      {
        algorithm: 'HS256',
        secret: this._configService.get('auth.secret', { infer: true })!,
        issuer: this._configService.get('auth.issuer', { infer: true })!,
        jwtid: uuid(),
        expiresIn: this._configService.get('auth.accessTokenExpiresIn', {
          infer: true,
        })!,
      },
    );
    return accessToken;
  }

  public async generateTokenPair(accountId: string): Promise<TokenPair> {
    const [accessToken, refreshToken] = await Promise.all([
      this.signJwt(accountId),
      this.signRefreshToken(accountId),
    ]);

    return {
      accessToken,
      refreshToken,
    };
  }

  public async signRefreshToken(accountId: string): Promise<string> {
    const refreshToken = this._jwtService.sign(
      {
        sub: accountId,
        tokenType: 'refresh',
      },
      {
        algorithm: 'HS256',
        secret: this._configService.get('auth.refreshSecret', { infer: true })!,
        issuer: this._configService.get('auth.issuer', { infer: true })!,
        jwtid: uuid(),
        expiresIn: this._configService.get('auth.refreshTokenExpiresIn', {
          infer: true,
        })!,
      },
    );
    return refreshToken;
  }

  public async verifyRefreshToken(token: string): Promise<RefreshTokenPayload> {
    try {
      return this._jwtService.verify(token, {
        secret: this._configService.get('auth.refreshSecret', { infer: true })!,
      });
    } catch (error: any) {
      // Handle specific JWT errors
      if (error.name === 'TokenExpiredError') {
        throw new UnauthorizedException('Refresh token has expired');
      } else if (error.name === 'JsonWebTokenError') {
        throw new UnauthorizedException('Malformed refresh token');
      } else if (error.name === 'NotBeforeError') {
        throw new UnauthorizedException('Refresh token not active yet');
      } else {
        throw new UnauthorizedException('Invalid refresh token');
      }
    }
  }

  public async verifyAccessToken(token: string): Promise<any> {
    try {
      return this._jwtService.verify(token, {
        secret: this._configService.get('auth.secret', { infer: true })!,
      });
    } catch (error: any) {
      // Handle specific JWT errors
      if (error.name === 'TokenExpiredError') {
        throw new UnauthorizedException('Access token has expired');
      } else if (error.name === 'JsonWebTokenError') {
        throw new UnauthorizedException('Malformed access token');
      } else if (error.name === 'NotBeforeError') {
        throw new UnauthorizedException('Access token not active yet');
      } else {
        throw new UnauthorizedException('Invalid access token');
      }
    }
  }

  public async refreshAccessToken(
    refreshToken: string,
    accountId: string,
  ): Promise<TokenPair> {
    // Verify the refresh token
    const payload = await this.verifyRefreshToken(refreshToken);

    if (payload.tokenType !== 'refresh') {
      throw new UnauthorizedException('Invalid token type');
    }

    if (payload.sub !== accountId) {
      throw new UnauthorizedException('Token does not match account');
    }

    // Generate new token pair
    return this.generateTokenPair(payload.sub);
  }
}
