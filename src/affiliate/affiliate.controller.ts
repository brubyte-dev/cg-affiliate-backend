import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  Param,
  ParseBoolPipe,
  ParseEnumPipe,
  ParseIntPipe,
  ParseUUIDPipe,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import {
  affiliateApiModels,
  affiliateApiTags,
  changePasswordApiOperation,
  getAllCampaignsApiOperation,
  getCampaignByIdApiOperation,
  getCommissionByIdApiOperation,
  getCommissionsApiOperation,
  getMeApiOperation,
  getOrderByIdApiOperation,
  getOrdersApiOperation,
  joinCampaignApiOperation,
  optOutCampaignApiOperation,
} from './affiliate.swagger';
import { AffiliateDto } from '../common/dtos/affiliate.dto';
import { AffiliateService } from './affiliate.service';
import { ApiResponseDto } from '../common/dtos/api-response.dto';
import { AuthenticatedUser } from '../auth/decorators/authenticated-user.decorator';
import { CampaignDto } from '../common/dtos/campaign.dto';
import { ChangePasswordDto } from './dtos/change-password.dto';
import { CommissionDto } from './dtos/commission.dto';
import { OrderDto } from './dtos/order.dto';
import { OrderStatus } from '../common/entities/affiliate-order.entity';

enum SortBy {
  END_DATE = 'endDate',
  START_DATE = 'startDate',
}

enum SortOrder {
  ASC = 'ASC',
  DESC = 'DESC',
}

@Controller('affiliate')
@affiliateApiTags()
@affiliateApiModels()
export class AffiliateController {
  public constructor(private readonly _affiliateService: AffiliateService) {}

  @Put('change-password')
  @changePasswordApiOperation()
  public async changePassword(
    @AuthenticatedUser() user: AffiliateDto,
    @Body() changePasswordDto: ChangePasswordDto,
  ): Promise<ApiResponseDto> {
    return await this._affiliateService.changePassword(user, changePasswordDto);
  }

  @Get('campaigns')
  @getAllCampaignsApiOperation()
  public async getAllCampaigns(
    @AuthenticatedUser() user: AffiliateDto,
    @Query('name') name?: string,
    @Query('status', new ParseBoolPipe({ optional: true })) status?: boolean,
    @Query('sortBy', new ParseEnumPipe(SortBy, { optional: true }))
    sortBy?: SortBy,
    @Query('sortOrder', new ParseEnumPipe(SortOrder, { optional: true }))
    sortOrder?: SortOrder,
    @Query(
      'take',
      new ParseIntPipe({ optional: true }),
      new DefaultValuePipe(10),
    )
    take?: number,
    @Query(
      'skip',
      new ParseIntPipe({ optional: true }),
      new DefaultValuePipe(0),
    )
    skip?: number,
  ): Promise<Array<CampaignDto>> {
    return await this._affiliateService.getAllCampaigns(
      user,
      name,
      status,
      sortBy,
      sortOrder,
      take,
      skip,
    );
  }

  @Get('campaign/:id')
  @getCampaignByIdApiOperation()
  public async getCampaignById(
    @AuthenticatedUser() user: AffiliateDto,
    @Param('id', new ParseUUIDPipe({ optional: false })) id: string,
  ): Promise<CampaignDto> {
    return await this._affiliateService.getCampaignById(user, id);
  }

  @Post('campaign/join/:id')
  @joinCampaignApiOperation()
  public async joinCampaign(
    @AuthenticatedUser() user: AffiliateDto,
    @Param('id', new ParseUUIDPipe({ optional: false })) id: string,
  ): Promise<CampaignDto> {
    return await this._affiliateService.joinCampaign(user, id);
  }

  @Post('campaign/optout/:id')
  @optOutCampaignApiOperation()
  public async optOutCampaign(
    @AuthenticatedUser() user: AffiliateDto,
    @Param('id', new ParseUUIDPipe({ optional: false })) id: string,
  ): Promise<CampaignDto> {
    return await this._affiliateService.optOutCampaign(user, id);
  }

  @Get('orders')
  @getOrdersApiOperation()
  public async getOrders(
    @AuthenticatedUser() user: AffiliateDto,
    @Query('campaignId', new ParseUUIDPipe({ optional: true }))
    campaignId: string,
    @Query('status') status?: OrderStatus,
    @Query(
      'take',
      new ParseIntPipe({ optional: true }),
      new DefaultValuePipe(10),
    )
    take?: number,
    @Query(
      'skip',
      new ParseIntPipe({ optional: true }),
      new DefaultValuePipe(0),
    )
    skip?: number,
  ): Promise<Array<OrderDto>> {
    return await this._affiliateService.getOrders(
      user,
      campaignId,
      status,
      take,
      skip,
    );
  }

  @Get('order/:id')
  @getOrderByIdApiOperation()
  public async getOrderById(
    @AuthenticatedUser() user: AffiliateDto,
    @Param('id', new ParseUUIDPipe({ optional: false })) id: string,
  ): Promise<OrderDto> {
    return await this._affiliateService.getOrderById(user, id);
  }

  @Get('commissions')
  @getCommissionsApiOperation()
  public async getCommissions(
    @AuthenticatedUser() user: AffiliateDto,
    @Query('campaignId', new ParseUUIDPipe({ optional: true }))
    campaignId: string,
    @Query(
      'take',
      new ParseIntPipe({ optional: true }),
      new DefaultValuePipe(10),
    )
    take?: number,
    @Query(
      'skip',
      new ParseIntPipe({ optional: true }),
      new DefaultValuePipe(0),
    )
    skip?: number,
  ): Promise<Array<CommissionDto>> {
    return await this._affiliateService.getCommissions(
      user,
      campaignId,
      take,
      skip,
    );
  }

  @Get('commission/:id')
  @getCommissionByIdApiOperation()
  public async getCommissionById(
    @AuthenticatedUser() user: AffiliateDto,
    @Param('id', new ParseUUIDPipe({ optional: false })) id: string,
  ): Promise<CommissionDto> {
    return await this._affiliateService.getCommissionById(user, id);
  }

  @Get('me')
  @getMeApiOperation()
  public async me(
    @AuthenticatedUser() user: AffiliateDto,
  ): Promise<AffiliateDto> {
    return await this._affiliateService.me(user);
  }
}
