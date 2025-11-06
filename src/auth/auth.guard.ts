import {
  CanActivate,
  ExecutionContext,
  Injectable,
  Logger,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { AffiliateDto } from '../common/dtos/affiliate.dto';
import { AffiliateEntity } from '../common/entities/affiliate.entity';
import { Config } from '../config';
import { ConfigService } from '@nestjs/config';
import { EntityManager } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { PUBLIC_ENDPOINT_KEY } from './decorators/public.decorator';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { SCOPES_KEY } from './decorators/scopes.decorator';

@Injectable()
export class AuthGuard implements CanActivate {
  private readonly _logger = new Logger(AuthGuard.name);

  public constructor(
    private readonly _configService: ConfigService<Config>,
    private readonly _jwtService: JwtService,
    private readonly _reflector: Reflector,
    private readonly _entityManager: EntityManager,
  ) {}

  private _extractTokenFromHeader(request: Request): string | undefined {
    const [type, token] = request.headers.authorization?.split(' ') ?? [];

    return type === 'Bearer' ? token : undefined;
  }

  private async _affiliateInfo(userId: string): Promise<AffiliateDto> {
    const affiliate = await this._entityManager.findOne(AffiliateEntity, {
      where: { id: userId },
    });

    if (!affiliate) {
      throw new NotFoundException('Affiliate not found');
    }

    return AffiliateDto.createFromEntity(affiliate);
  }

  public async canActivate(context: ExecutionContext): Promise<boolean> {
    const isPublic = this._reflector.getAllAndOverride<boolean>(
      PUBLIC_ENDPOINT_KEY,
      [context.getHandler(), context.getClass()],
    );

    if (isPublic) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const token = this._extractTokenFromHeader(request);

    if (!token) {
      this._logger.error('Authorization token missing in request.');
      throw new UnauthorizedException();
    }

    try {
      const payload = await this._jwtService.verifyAsync(token, {
        algorithms: ['HS256'],
        secret: this._configService.get('auth.secret', { infer: true })!,
        issuer: this._configService.get('auth.issuer', { infer: true })!,
        maxAge: 3600,
      });

      const requiredScopes =
        this._reflector.getAllAndOverride<Array<string>>(SCOPES_KEY, [
          context.getHandler(),
          context.getClass(),
        ]) || [];

      const providedScopes: Array<string> = payload?.scopes?.split(' ') || [];

      const matchingScopes = providedScopes.filter((scope) =>
        requiredScopes.includes(scope),
      );

      if (requiredScopes.length && !matchingScopes.length) {
        this._logger.error('Authorization failed. Insufficient permissions.');
        throw new UnauthorizedException();
      }

      //set affiliate info in request object
      const affiliateInfo = await this._affiliateInfo(payload.sub);
      request['affiliate'] = affiliateInfo;
    } catch (error: any) {
      // Handle specific JWT errors with detailed logging
      if (error.name === 'TokenExpiredError') {
        this._logger.error('Access token has expired');
        throw new UnauthorizedException('Access token has expired');
      } else if (error.name === 'JsonWebTokenError') {
        this._logger.error('Malformed access token');
        throw new UnauthorizedException('Malformed access token');
      } else if (error.name === 'NotBeforeError') {
        this._logger.error('Access token not active yet');
        throw new UnauthorizedException('Access token not active yet');
      } else {
        this._logger.error('Authorization failed.', error.message);
        throw new UnauthorizedException('Invalid access token');
      }
    }

    return true;
  }
}
