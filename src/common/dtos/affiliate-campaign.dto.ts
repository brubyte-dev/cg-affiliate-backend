import { Expose, Type } from 'class-transformer';
import { IsDate, IsString, IsUUID } from 'class-validator';
import { AffiliateCampaignEntity } from '../../common/entities/affiliate-campaign.entity';
import { AffiliateDto } from './affiliate.dto';
import { CampaignDto } from './campaign.dto';

export class AffiliateCampaignDto {
  @Expose()
  @IsUUID()
  public readonly id: string;

  @Expose()
  @Type(() => AffiliateDto)
  public readonly affiliate: AffiliateDto;

  @Expose()
  @Type(() => CampaignDto)
  public readonly campaign: CampaignDto;

  @Expose()
  @IsString()
  public readonly couponCode: string;

  @Expose()
  @IsDate()
  public readonly joinedAt: Date;

  public constructor(values: AffiliateCampaignDto) {
    Object.assign(this, values);
  }

  public static createFromEntity(
    entity: AffiliateCampaignEntity,
  ): AffiliateCampaignDto {
    return new AffiliateCampaignDto({
      id: entity.id,
      affiliate: entity.affiliate
        ? AffiliateDto.createFromEntity(entity.affiliate)
        : null,
      campaign: entity.campaign
        ? CampaignDto.createFromEntity(entity.campaign)
        : null,
      couponCode: entity.couponCode,
      joinedAt: entity.joinedAt,
    });
  }
}
