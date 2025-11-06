import {
  AffiliateEntity,
  AffiliateStatus,
} from '../../common/entities/affiliate.entity';
import { Expose, Type } from 'class-transformer';
import { IsEnum, IsString, IsUUID } from 'class-validator';
import { AffiliateCampaignDto } from './affiliate-campaign.dto';
import { CountryDto } from '../../common/dtos/country.dto';

export class AffiliateDto {
  @Expose()
  @IsUUID()
  public readonly id: string;

  @Expose()
  @IsString()
  public readonly name: string;

  @Expose()
  @IsString()
  public readonly email: string;

  @Expose()
  @Type(() => CountryDto)
  public readonly country: CountryDto;

  @Expose()
  @IsString()
  public readonly region?: string;

  @Expose()
  public readonly socialAccounts?: Record<string, any>;

  @Expose()
  public readonly paymentDetails?: Record<string, any>;

  @Expose()
  public readonly metadata?: Record<string, any>;

  @Expose()
  @Type(() => AffiliateCampaignDto)
  public readonly joinedCampaigns?: Array<AffiliateCampaignDto>;

  @Expose()
  @IsEnum(AffiliateStatus)
  public readonly affiliateStatus: AffiliateStatus;

  @Expose()
  public readonly createdAt: Date;

  @Expose()
  public readonly updatedAt: Date;

  public constructor(values: AffiliateDto) {
    Object.assign(this, values);
  }

  public static createFromEntity(entity: AffiliateEntity): AffiliateDto {
    return new AffiliateDto({
      id: entity.id,
      name: entity.name,
      email: entity.email,
      country: entity.country
        ? CountryDto.createFromEntity(entity.country)
        : null,
      region: entity.region,
      socialAccounts: entity.socialAccounts,
      paymentDetails: entity.paymentDetails,
      metadata: entity.metadata,
      joinedCampaigns: entity.joinedCampaigns
        ? entity.joinedCampaigns.map((ac) =>
            AffiliateCampaignDto.createFromEntity(ac),
          )
        : [],
      affiliateStatus: entity.affiliateStatus,
      createdAt: entity.createdAt,
      updatedAt: entity.updatedAt,
    });
  }
}
