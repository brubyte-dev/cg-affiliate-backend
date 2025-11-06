import {
  AffiliateCommissionEntity,
  CommissionStatus,
} from '../../common/entities/affiliate-commission.entity';
import { Expose, Type } from 'class-transformer';
import { AffiliateDto } from '../../common/dtos/affiliate.dto';
import { CommissionType } from '../../common/entities/campaign.entity';
import { IsEnum } from 'class-validator';
import { OrderDto } from './order.dto';

export class CommissionDto {
  @Expose()
  public readonly id: string;

  @Expose()
  @Type(() => OrderDto)
  public readonly order: OrderDto;

  @Expose()
  @Type(() => AffiliateDto)
  public readonly affiliate: AffiliateDto;

  @Expose()
  public readonly campaignId: string;

  @Expose()
  public readonly commissionAmount: number;

  @Expose()
  @IsEnum(CommissionType)
  public readonly commissionType: CommissionType;

  @Expose()
  @IsEnum(CommissionStatus)
  public readonly status: CommissionStatus;

  @Expose()
  public readonly approvedAt: Date;

  @Expose()
  public readonly paidAt: Date;

  @Expose()
  public readonly paymentReference: string;

  @Expose()
  public readonly notes: string;

  public constructor(values: CommissionDto) {
    Object.assign(this, values);
  }

  public static createFromEntity(
    entity: AffiliateCommissionEntity,
  ): CommissionDto {
    return new CommissionDto({
      id: entity.id,
      order: OrderDto.createFromEntity(entity.order),
      affiliate: AffiliateDto.createFromEntity(entity.affiliate),
      campaignId: entity.campaign.id,
      commissionAmount: entity.commissionAmount,
      commissionType: entity.commissionType,
      status: entity.status,
      approvedAt: entity.approvedAt,
      paidAt: entity.paidAt,
      paymentReference: entity.paymentReference,
      notes: entity.notes,
    });
  }
}
