import * as bcrypt from 'bcryptjs';
import {
  BadRequestException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { EntityManager, IsNull, Raw } from 'typeorm';
import { AffiliateCampaignEntity } from '../common/entities/affiliate-campaign.entity';
import { AffiliateCommissionEntity } from '../common/entities/affiliate-commission.entity';
import { AffiliateDto } from '../common/dtos/affiliate.dto';
import { AffiliateEntity } from '../common/entities/affiliate.entity';
import { AffiliateOrderEntity, OrderStatus } from '../common/entities/affiliate-order.entity';
import { ApiResponseDto } from '../common/dtos/api-response.dto';
import { CampaignDto } from '../common/dtos/campaign.dto';
import { CampaignEntity } from '../common/entities/campaign.entity';
import { ChangePasswordDto } from './dtos/change-password.dto';
import { CommissionDto } from './dtos/commission.dto';
import { OrderDto } from './dtos/order.dto';
import { merge } from 'lodash';

@Injectable()
export class AffiliateService {
  private readonly _logger = new Logger(AffiliateService.name);

  public constructor(private readonly _entityManager: EntityManager) {}

  public async changePassword(
    affiliate: AffiliateDto,
    changePasswordDto: ChangePasswordDto,
  ): Promise<ApiResponseDto> {
    this._logger.log(`Changing password for user ID: ${affiliate.id}`);

    const affiliateEntity = await this._entityManager.findOne(AffiliateEntity, {
      where: { id: affiliate.id },
    });

    if (!affiliateEntity) {
      this._logger.warn(`No user found with ID: ${affiliate.id}`);
      throw new NotFoundException('User not found');
    }

    const compare = await bcrypt.compare(
      changePasswordDto.currentPassword,
      affiliateEntity.password,
    );

    if (!compare) {
      this._logger.warn(
        `Old password does not match for affiliate ID: ${affiliateEntity.id}`,
      );
      throw new BadRequestException('Old password is incorrect');
    }

    const salt = await bcrypt.genSalt(12);
    const newHashedPassword = await bcrypt.hash(
      changePasswordDto.newPassword,
      salt,
    );

    affiliateEntity.password = newHashedPassword;
    await this._entityManager.save(affiliateEntity);
    this._logger.log(
      `Password changed for affiliate ID: ${affiliateEntity.id}`,
    );

    return new ApiResponseDto('Password changed successfully');
  }

  public async getAllCampaigns(
    affiliate: AffiliateDto,
    name?: string,
    status?: boolean,
    sortBy?: 'endDate' | 'startDate',
    sortOrder?: 'ASC' | 'DESC',
    take?: number,
    skip?: number,
  ): Promise<Array<CampaignDto>> {
    this._logger.log(`Fetching campaigns for affiliate ID: ${affiliate.id}`);

    // Build where clause properly
    const whereClause: any = {
      deletedAt: IsNull(),
    };

    // Add name filter if provided
    if (name) {
      whereClause.name = Raw((alias) => `${alias} ILIKE :name`, {
        name: `%${name}%`,
      });
    }

    // Add status filter if provided (explicitly check for boolean)
    if (status !== undefined && status !== null) {
      whereClause.active = status;
    }

    const campaigns = await this._entityManager.find(CampaignEntity, {
      where: whereClause,
      relations: ['affiliates'],
      order: sortBy ? { [sortBy]: sortOrder || 'ASC' } : {},
      take,
      skip,
    });

    return campaigns.map((campaign) =>
      CampaignDto.createFromEntity(campaign, affiliate.id),
    );
  }

  public async getCampaignById(
    affiliate: AffiliateDto,
    id: string,
  ): Promise<CampaignDto> {
    this._logger.log(
      `Fetching campaign ID: ${id} for affiliate ID: ${affiliate.id}`,
    );

    const campaign = await this._entityManager.findOne(CampaignEntity, {
      where: { id, deletedAt: IsNull() },
      relations: ['affiliates'],
    });

    if (!campaign) {
      this._logger.warn(`No campaign found with ID: ${id}`);
      throw new NotFoundException('Campaign not found');
    }

    return CampaignDto.createFromEntity(campaign, affiliate.id);
  }

  public async joinCampaign(
    affiliate: AffiliateDto,
    id: string,
  ): Promise<CampaignDto> {
    this._logger.log(
      `Affiliate ID: ${affiliate.id} joining campaign ID: ${id}`,
    );

    const campaign = await this._entityManager.findOne(CampaignEntity, {
      where: { id, deletedAt: IsNull() },
      relations: ['affiliates'],
    });

    if (!campaign) {
      this._logger.warn(`No campaign found with ID: ${id}`);
      throw new NotFoundException('Campaign not found');
    }

    const affiliateEntity = await this._entityManager.findOne(AffiliateEntity, {
      where: { id: affiliate.id },
    });

    if (!affiliateEntity) {
      this._logger.warn(`No affiliate found with ID: ${affiliate.id}`);
      throw new NotFoundException('Affiliate not found');
    }

    if (
      campaign.affiliates.some((aff) => aff.affiliate.id === affiliateEntity.id)
    ) {
      this._logger.warn(
        `Affiliate ID: ${affiliate.id} is already a member of campaign ID: ${id}`,
      );
      throw new BadRequestException(
        'Affiliate is already a member of this campaign',
      );
    }

    //create entry in AffiliateCampaignEntity
    const affiliateCampaign = new AffiliateCampaignEntity();
    affiliateCampaign.affiliate = affiliateEntity;
    affiliateCampaign.campaign = campaign;
    affiliateCampaign.couponCode = `AFF-${affiliateEntity.id.substring(0, 8).toUpperCase()}-${Math.floor(
      1000 + Math.random() * 9000,
    )}`;
    affiliateCampaign.joinedAt = new Date();
    await this._entityManager.save(affiliateCampaign);

    this._logger.log(`Affiliate ID: ${affiliate.id} joined campaign ID: ${id}`);

    //find updated campaign with affiliates
    const updatedCampaign = await this._entityManager.findOne(CampaignEntity, {
      where: { id },
      relations: ['affiliates'],
    });

    return CampaignDto.createFromEntity(updatedCampaign, affiliate.id);
  }

  public async optOutCampaign(
    affiliate: AffiliateDto,
    id: string,
  ): Promise<CampaignDto> {
    this._logger.log(
      `Affiliate ID: ${affiliate.id} opting out of campaign ID: ${id}`,
    );

    const campaign = await this._entityManager.findOne(CampaignEntity, {
      where: { id, deletedAt: IsNull() },
      relations: ['affiliates'],
    });

    if (!campaign) {
      this._logger.warn(`No campaign found with ID: ${id}`);
      throw new NotFoundException('Campaign not found');
    }

    const affiliateEntity = await this._entityManager.findOne(AffiliateEntity, {
      where: { id: affiliate.id },
    });

    if (!affiliateEntity) {
      this._logger.warn(`No affiliate found with ID: ${affiliate.id}`);
      throw new NotFoundException('Affiliate not found');
    }

    const affiliateCampaign = await this._entityManager.findOne(
      AffiliateCampaignEntity,
      {
        where: {
          affiliate: { id: affiliateEntity.id },
          campaign: { id: campaign.id },
        },
      },
    );

    if (!affiliateCampaign) {
      this._logger.warn(
        `Affiliate ID: ${affiliate.id} is not a member of campaign ID: ${id}`,
      );
      throw new BadRequestException(
        'Affiliate is not a member of this campaign',
      );
    }

    affiliateCampaign.optOut = true;
    await this._entityManager.save(affiliateCampaign);

    this._logger.log(
      `Affiliate ID: ${affiliate.id} opted out of campaign ID: ${id}`,
    );

    //find updated campaign with affiliates
    const updatedCampaign = await this._entityManager.findOne(CampaignEntity, {
      where: { id },
      relations: ['affiliates'],
    });

    return CampaignDto.createFromEntity(updatedCampaign, affiliate.id);
  }

  public async getOrders(
    user: AffiliateDto,
    campaignId?: string,
    status?: OrderStatus,
    take?: number,
    skip?: number,
  ): Promise<Array<OrderDto>> {
    this._logger.log(`Fetching orders for affiliate ID: ${user.id}`);

    const whereClause = merge(
      campaignId && { campaignId: campaignId },
      status && { status: status },
      {
        affiliateId: user.id,
      },
    );

    const orders = await this._entityManager.find(AffiliateOrderEntity, {
      where: whereClause,
      relations: ['affiliate', 'campaign', 'affiliateCampaign'],
      order: { createdAt: 'DESC' },
      take,
      skip,
    });

    return orders.map((order) => OrderDto.createFromEntity(order));
  }

  public async getOrderById(user: AffiliateDto, id: string): Promise<OrderDto> {
    this._logger.log(`Fetching order ID: ${id} for affiliate ID: ${user.id}`);

    const order = await this._entityManager.findOne(AffiliateOrderEntity, {
      where: { id, affiliateId: user.id },
      relations: ['affiliate', 'campaign', 'affiliateCampaign'],
    });

    if (!order) {
      this._logger.warn(`No order found with ID: ${id}`);
      throw new NotFoundException('Order not found');
    }

    return OrderDto.createFromEntity(order);
  }

  public async getCommissions(
    user: AffiliateDto,
    campaignId: string,
    take?: number,
    skip?: number,
  ): Promise<Array<CommissionDto>> {
    this._logger.log(`Fetching commissions for affiliate ID: ${user.id}`);

    const whereClause = merge(campaignId && { campaignId: campaignId }, {
      affiliateId: user.id,
    });

    const commissions = await this._entityManager.find(
      AffiliateCommissionEntity,
      {
        where: whereClause,
        relations: [
          'order',
          'order.campaign',
          'affiliate',
          'campaign',
          'order.affiliateCampaign',
        ],
        order: { createdAt: 'DESC' },
        take,
        skip,
      },
    );

    return commissions.map((commission) =>
      CommissionDto.createFromEntity(commission),
    );
  }

  public async getCommissionById(
    user: AffiliateDto,
    id: string,
  ): Promise<CommissionDto> {
    this._logger.log(
      `Fetching commission ID: ${id} for affiliate ID: ${user.id}`,
    );

    const commission = await this._entityManager.findOne(
      AffiliateCommissionEntity,
      {
        where: { id, affiliateId: user.id },
        relations: [
          'order',
          'affiliate',
          'campaign',
          'order.affiliateCampaign',
        ],
      },
    );

    if (!commission) {
      this._logger.warn(`No commission found with ID: ${id}`);
      throw new NotFoundException('Commission not found');
    }

    return CommissionDto.createFromEntity(commission);
  }

  public async me(user: AffiliateDto): Promise<AffiliateDto> {
    this._logger.log(`Fetching profile for affiliate ID: ${user.id}`);

    const affiliateEntity = await this._entityManager.findOne(AffiliateEntity, {
      where: { id: user.id },
      relations: ['country', 'joinedCampaigns', 'joinedCampaigns.campaign'],
    });

    if (!affiliateEntity) {
      this._logger.warn(`No affiliate found with ID: ${user.id}`);
      throw new NotFoundException('Affiliate not found');
    }

    return AffiliateDto.createFromEntity(affiliateEntity);
  }
}
