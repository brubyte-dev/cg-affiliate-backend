import {
  AffiliateOrderEntity,
  OrderStatus,
} from '../../common/entities/affiliate-order.entity';
import { Expose, Type } from 'class-transformer';
import { CampaignDto } from '../../common/dtos/campaign.dto';

export class OrderDto {
  @Expose()
  public readonly id: string;

  @Expose()
  public readonly orderNumber: string;

  @Expose()
  @Type(() => CampaignDto)
  public readonly campaign: CampaignDto;

  @Expose()
  public readonly coupon: string;

  @Expose()
  public readonly customerName: string;

  @Expose()
  public readonly orderAmount: number;

  @Expose()
  public readonly commissionAmount: number;

  @Expose()
  public readonly status: OrderStatus;

  @Expose()
  public readonly metadata: Record<string, any>;

  @Expose()
  public readonly date: Date;

  public constructor(values: OrderDto) {
    Object.assign(this, values);
  }

  public static createFromEntity(entity: AffiliateOrderEntity): OrderDto {
    return new OrderDto({
      id: entity.id,
      orderNumber: entity.orderNumber,
      campaign: entity.campaign
        ? CampaignDto.createFromEntity(entity.campaign)
        : null,
      coupon: entity.affiliateCampaign.couponCode,
      customerName: entity.customerName,
      orderAmount: entity.orderAmount,
      commissionAmount: entity.commissionAmount,
      status: entity.status,
      metadata: entity.metadata,
      date: entity.orderDate,
    });
  }
}
