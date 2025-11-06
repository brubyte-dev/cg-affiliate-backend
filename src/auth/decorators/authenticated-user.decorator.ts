import { ExecutionContext, createParamDecorator } from '@nestjs/common';
import { AffiliateDto } from '../../common/dtos/affiliate.dto';

// eslint-disable-next-line @typescript-eslint/naming-convention
export const AuthenticatedUser = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): AffiliateDto => {
    const request = ctx.switchToHttp().getRequest();

    const affiliate = request.affiliate;
    const userDto = new AffiliateDto({
      id: affiliate?.id,
      email: affiliate?.email || '',
      name: affiliate?.name || '',
      country: affiliate.country,
      region: affiliate.region,
      socialAccounts: affiliate.socialAccounts,
      paymentDetails: affiliate.paymentDetails,
      metadata: affiliate.metadata,
      affiliateStatus: affiliate.affiliateStatus,
      createdAt: affiliate.createdAt,
      updatedAt: affiliate.updatedAt,
    });

    return userDto;
  },
);
