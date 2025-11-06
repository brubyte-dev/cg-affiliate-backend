import {
  CampaignEntity,
  CommissionType,
} from '../../common/entities/campaign.entity';
import {
  IsBoolean,
  IsDate,
  IsEnum,
  IsNumber,
  IsString,
  IsUUID,
} from 'class-validator';
import { Expose } from 'class-transformer';

export class CampaignDto {
  @Expose()
  @IsUUID()
  public readonly id: string;

  @Expose()
  @IsString()
  public readonly name: string;

  @Expose()
  @IsString()
  public readonly description: string;

  @Expose()
  @IsEnum(CommissionType)
  public readonly commissionType: CommissionType;

  @Expose()
  @IsNumber()
  public readonly commissionValue: number;

  @Expose()
  @IsDate()
  public readonly startDate: Date;

  @Expose()
  @IsDate()
  public readonly endDate: Date;

  @Expose()
  @IsBoolean()
  public readonly active: boolean;

  @Expose()
  public readonly brand: string;

  @Expose()
  public readonly joined: boolean;

  @Expose()
  public readonly optOut: boolean;

  @Expose()
  public readonly couponCode: string;

  @Expose()
  public readonly couponDiscount: number;

  @Expose()
  public readonly resourceUrl?: string;

  @Expose()
  public readonly metadata?: Record<string, any> | null;

  public constructor(values: CampaignDto) {
    Object.assign(this, values);
  }

  public static createFromEntity(
    entity: CampaignEntity,
    affiliateId?: string,
  ): CampaignDto {
    return new CampaignDto({
      id: entity.id,
      name: entity.name,
      description: entity.description,
      commissionType: entity.commissionType,
      commissionValue: entity.commissionValue,
      couponDiscount: entity.couponDiscount,
      startDate: entity.startDate,
      endDate: entity.endDate,
      active: entity.active,
      brand: entity.brand ? entity.brand.name : null,
      joined:
        affiliateId && entity.affiliates
          ? entity.affiliates.some(
              (affiliateCampaign) =>
                affiliateCampaign.affiliate?.id === affiliateId,
            )
          : false,
      optOut:
        affiliateId && entity.affiliates
          ? entity.affiliates.find(
              (affiliateCampaign) =>
                affiliateCampaign.affiliate?.id === affiliateId,
            )?.optOut || false
          : false,
      couponCode:
        affiliateId && entity.affiliates
          ? entity.affiliates.find(
              (affiliateCampaign) =>
                affiliateCampaign.affiliate?.id === affiliateId,
            )?.couponCode || null
          : null,
      resourceUrl: entity.resourceUrl,
      metadata: entity.metadata ? entity.metadata : null,
    });
  }
}
