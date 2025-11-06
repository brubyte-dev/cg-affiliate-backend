import {
  ApiBearerAuth,
  ApiBody,
  ApiExtraModels,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiResponse,
  ApiTags,
  getSchemaPath,
} from '@nestjs/swagger';
import { AffiliateDto } from '../common/dtos/affiliate.dto';
import { ApiResponseDto } from '../common/dtos/api-response.dto';
import { CampaignDto } from '../common/dtos/campaign.dto';
import { ChangePasswordDto } from './dtos/change-password.dto';
import { CommissionDto } from './dtos/commission.dto';
import { OrderDto } from './dtos/order.dto';
import { applyDecorators } from '@nestjs/common';

export const affiliateApiTags = (): ReturnType<typeof ApiTags> =>
  ApiTags('Affiliate');

export const affiliateApiModels = (): ReturnType<typeof ApiExtraModels> =>
  ApiExtraModels(
    AffiliateDto,
    ApiResponseDto,
    CampaignDto,
    CommissionDto,
    OrderDto,
    ChangePasswordDto,
  );

// Change Password endpoint
export const changePasswordApiOperation = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({
      summary: 'Change affiliate password',
      description: `
        Allows authenticated affiliate to change their password.
        Requires current password verification for security.
        
        **Security Process:**
        - Verify current password
        - Validate new password strength
        - Update password securely
        - Log security event
        
        **Password Requirements:**
        - Minimum 8 characters
        - Mixed case letters
        - Numbers required
        - Special characters recommended
      `,
    }),
    ApiBody({
      type: ChangePasswordDto,
      description: 'Password change details',
      examples: {
        change_password: {
          summary: 'Change Password',
          description: 'Update account password',
          value: {
            currentPassword: 'CurrentPass123!',
            newPassword: 'NewSecurePass123!',
            confirmPassword: 'NewSecurePass123!',
          },
        },
      },
    }),
    ApiBearerAuth(),
    ApiResponse({
      status: 200,
      description: 'Password changed successfully',
      schema: {
        $ref: getSchemaPath(ApiResponseDto),
      },
      examples: {
        password_changed: {
          summary: 'Password Changed',
          value: {
            message: 'Password changed successfully',
            error: null,
          },
        },
      },
    }),
    ApiResponse({
      status: 400,
      description: 'Bad Request - Validation errors',
      schema: {
        $ref: getSchemaPath(ApiResponseDto),
      },
      examples: {
        wrong_current_password: {
          summary: 'Wrong Current Password',
          value: {
            message: 'Password change failed',
            error: 'Old password is incorrect',
          },
        },
      },
    }),
    ApiResponse({
      status: 404,
      description: 'Not Found - User not found',
      schema: {
        $ref: getSchemaPath(ApiResponseDto),
      },
      examples: {
        user_not_found: {
          summary: 'User Not Found',
          value: {
            message: 'Password change failed',
            error: 'User not found',
          },
        },
      },
    }),
  );

// Get All Campaigns endpoint
export const getAllCampaignsApiOperation = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({
      summary: 'Get all campaigns for affiliate',
      description: `
        Retrieves all campaigns available to the authenticated affiliate.
        Supports filtering, sorting, and pagination.
        
        **Features:**
        - Filter by campaign name (partial match)
        - Filter by status (active/inactive)
        - Sort by endDate or startDate
        - Sort order ASC or DESC
        - Pagination support
        
        **Response includes:**
        - Campaign details
        - Join status for current affiliate
        - Commission information
        - Campaign dates and status
      `,
    }),
    ApiQuery({
      name: 'name',
      required: false,
      type: String,
      description: 'Filter campaigns by name (partial match)',
      example: 'Summer Sale',
    }),
    ApiQuery({
      name: 'status',
      required: false,
      type: Boolean,
      description: 'Filter by campaign status (true=active, false=inactive)',
      example: true,
    }),
    ApiQuery({
      name: 'sortBy',
      required: false,
      enum: ['endDate', 'startDate'],
      description: 'Field to sort by',
      example: 'endDate',
    }),
    ApiQuery({
      name: 'sortOrder',
      required: false,
      enum: ['ASC', 'DESC'],
      description: 'Sort order',
      example: 'DESC',
    }),
    ApiQuery({
      name: 'take',
      required: false,
      type: Number,
      description: 'Number of records to retrieve (default: 10)',
      example: 10,
    }),
    ApiQuery({
      name: 'skip',
      required: false,
      type: Number,
      description: 'Number of records to skip (default: 0)',
      example: 0,
    }),
    ApiBearerAuth(),
    ApiResponse({
      status: 200,
      description: 'Campaigns retrieved successfully',
      schema: {
        $ref: getSchemaPath(CampaignDto),
      },
      examples: {
        success: {
          summary: 'Orders retrieved successfully',
          value: [
            {
              id: '5366860d-a428-46c4-a606-b99414149a9e',
              name: 'Demo Cam',
              description: 'Cam Description',
              commissionType: 'PERCENTAGE',
              commissionValue: '5.00',
              couponDiscount: '0.00',
              startDate: '2025-10-14T18:30:00.000Z',
              endDate: '2025-12-14T18:30:00.000Z',
              active: true,
              brand: 'FundedKingdom',
              joined: false,
              optOut: false,
              couponCode: null,
              metadata: null,
            },
            {
              id: '5366860d-a428-46c4-a606-b99414149a9e',
              name: 'Demo Cam',
              description: 'Cam Description',
              commissionType: 'PERCENTAGE',
              commissionValue: '5.00',
              couponDiscount: '0.00',
              startDate: '2025-10-14T18:30:00.000Z',
              endDate: '2025-12-14T18:30:00.000Z',
              active: true,
              brand: 'FundedKingdom',
              joined: false,
              optOut: false,
              couponCode: null,
              metadata: null,
            },
          ],
        },
      },
    }),
    ApiResponse({
      status: 401,
      description: 'Unauthorized - Authentication required',
    }),
  );

// Get Campaign By ID endpoint
export const getCampaignByIdApiOperation = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({
      summary: 'Get campaign details by ID',
      description: `
        Retrieves detailed information about a specific campaign.
        Shows join status and all campaign details.
      `,
    }),
    ApiParam({
      name: 'id',
      type: 'string',
      format: 'uuid',
      description: 'Campaign ID',
      example: '123e4567-e89b-12d3-a456-426614174000',
    }),
    ApiBearerAuth(),
    ApiResponse({
      status: 200,
      description: 'Campaign retrieved successfully',
      schema: {
        $ref: getSchemaPath(CampaignDto),
      },
      examples: {
        success: {
          summary: 'Orders retrieved successfully',
          value: {
            id: '5366860d-a428-46c4-a606-b99414149a9e',
            name: 'Demo Cam',
            description: 'Cam Description',
            commissionType: 'PERCENTAGE',
            commissionValue: '5.00',
            couponDiscount: '0.00',
            startDate: '2025-10-14T18:30:00.000Z',
            endDate: '2025-12-14T18:30:00.000Z',
            active: true,
            brand: 'FundedKingdom',
            joined: false,
            optOut: false,
            couponCode: null,
            metadata: null,
          },
        },
      },
    }),
    ApiResponse({
      status: 404,
      description: 'Campaign not found',
    }),
  );

// Join Campaign endpoint
export const joinCampaignApiOperation = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({
      summary: 'Join a campaign',
      description: `
        Allows affiliate to join a specific campaign.
        Creates affiliate-campaign relationship and generates coupon code.
        
        **Join Process:**
        - Validate campaign exists and is active
        - Check if affiliate already joined
        - Create affiliate-campaign entry
        - Generate unique coupon code
        - Return updated campaign details
      `,
    }),
    ApiParam({
      name: 'id',
      type: 'string',
      format: 'uuid',
      description: 'Campaign ID to join',
      example: '123e4567-e89b-12d3-a456-426614174000',
    }),
    ApiBearerAuth(),
    ApiResponse({
      status: 200,
      description: 'Successfully joined campaign',
      schema: {
        $ref: getSchemaPath(CampaignDto),
      },
      examples: {
        success: {
          summary: 'Orders retrieved successfully',
          value: {
            id: '5366860d-a428-46c4-a606-b99414149a9e',
            name: 'Demo Cam',
            description: 'Cam Description',
            commissionType: 'PERCENTAGE',
            commissionValue: '5.00',
            couponDiscount: '0.00',
            startDate: '2025-10-14T18:30:00.000Z',
            endDate: '2025-12-14T18:30:00.000Z',
            active: true,
            brand: 'FundedKingdom',
            joined: false,
            optOut: false,
            couponCode: null,
            metadata: null,
          },
        },
      },
    }),
    ApiResponse({
      status: 400,
      description: 'Bad Request - Already member or invalid campaign',
    }),
    ApiResponse({
      status: 404,
      description: 'Campaign or affiliate not found',
    }),
  );

// Opt Out Campaign endpoint
export const optOutCampaignApiOperation = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({
      summary: 'Opt out of a campaign',
      description: `
        Allows affiliate to opt out of a joined campaign.
        Sets optOut flag without removing the relationship.
      `,
    }),
    ApiParam({
      name: 'id',
      type: 'string',
      format: 'uuid',
      description: 'Campaign ID to opt out from',
    }),
    ApiBearerAuth(),
    ApiResponse({
      status: 200,
      description: 'Successfully opted out of campaign',
      schema: {
        $ref: getSchemaPath(CampaignDto),
      },
      examples: {
        success: {
          summary: 'Orders retrieved successfully',
          value: {
            id: '5366860d-a428-46c4-a606-b99414149a9e',
            name: 'Demo Cam',
            description: 'Cam Description',
            commissionType: 'PERCENTAGE',
            commissionValue: '5.00',
            couponDiscount: '0.00',
            startDate: '2025-10-14T18:30:00.000Z',
            endDate: '2025-12-14T18:30:00.000Z',
            active: true,
            brand: 'FundedKingdom',
            joined: false,
            optOut: false,
            couponCode: null,
            metadata: null,
          },
        },
      },
    }),
    ApiResponse({
      status: 400,
      description: 'Not a member of this campaign',
    }),
    ApiResponse({
      status: 404,
      description: 'Campaign not found',
    }),
  );

// Get Orders endpoint
export const getOrdersApiOperation = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiOperation({
      summary: 'Get affiliate orders',
      description: `
        Retrieves orders generated by the affiliate.
        Supports filtering by campaign and pagination.
      `,
    }),
    ApiQuery({
      name: 'campaignId',
      required: false,
      type: String,
      format: 'uuid',
      description: 'Filter by campaign ID',
    }),
    ApiQuery({
      name: 'take',
      required: false,
      type: Number,
      description: 'Number of records (default: 10)',
    }),
    ApiQuery({
      name: 'skip',
      required: false,
      type: Number,
      description: 'Number to skip (default: 0)',
    }),
    ApiBearerAuth(),
    ApiResponse({
      status: 200,
      description: 'Orders retrieved successfully',
      schema: {
        $ref: getSchemaPath(OrderDto),
      },
      examples: {
        success: {
          summary: 'Orders retrieved successfully',
          value: [
            {
              id: '3f4144f1-050e-40cf-86fc-31335c68497f',
              orderNumber: 'ODER11',
              campaign: {
                id: '237b3bb5-ab04-4c85-8df1-fd20194e7e66',
                name: 'Demo Cam4',
                description: 'Cam Description',
                commissionType: 'PERCENTAGE',
                commissionValue: '5.00',
                couponDiscount: '0.00',
                startDate: '2025-10-15T00:00:00.000Z',
                endDate: '2025-12-15T00:00:00.000Z',
                active: true,
                brand: 'FundedKingdom',
                joined: false,
                optOut: false,
                couponCode: null,
                metadata: null,
              },
              coupon: 'AFF-9D953A04-5549',
              customerName: 'Example',
              orderAmount: '500.00',
              commissionAmount: '10.00',
              status: 'CONFIRMED',
              metadata: null,
              date: '2025-10-21T08:07:03.861Z',
            },
            {
              id: '3f4144f1-050e-40cf-86fc-31335c68497f',
              orderNumber: 'ODER11',
              campaign: {
                id: '237b3bb5-ab04-4c85-8df1-fd20194e7e66',
                name: 'Demo Cam4',
                description: 'Cam Description',
                commissionType: 'PERCENTAGE',
                commissionValue: '5.00',
                couponDiscount: '0.00',
                startDate: '2025-10-15T00:00:00.000Z',
                endDate: '2025-12-15T00:00:00.000Z',
                active: true,
                brand: 'FundedKingdom',
                joined: false,
                optOut: false,
                couponCode: null,
                metadata: null,
              },
              coupon: 'AFF-9D953A04-5549',
              customerName: 'Example',
              orderAmount: '500.00',
              commissionAmount: '10.00',
              status: 'CONFIRMED',
              metadata: null,
              date: '2025-10-21T08:07:03.861Z',
            },
          ],
        },
      },
    }),
  );

// Get Order By ID endpoint
export const getOrderByIdApiOperation = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({
      summary: 'Get order details by ID',
      description: 'Retrieves detailed information about a specific order.',
    }),
    ApiParam({
      name: 'id',
      type: 'string',
      format: 'uuid',
      description: 'Order ID',
    }),
    ApiBearerAuth(),
    ApiResponse({
      status: 200,
      description: 'Order retrieved successfully',
      schema: {
        $ref: getSchemaPath(OrderDto),
      },
      examples: {
        success: {
          summary: 'Order retrieved successfully',
          value: {
            id: '3f4144f1-050e-40cf-86fc-31335c68497f',
            orderNumber: 'ODER11',
            campaign: {
              id: '237b3bb5-ab04-4c85-8df1-fd20194e7e66',
              name: 'Demo Cam4',
              description: 'Cam Description',
              commissionType: 'PERCENTAGE',
              commissionValue: '5.00',
              couponDiscount: '0.00',
              startDate: '2025-10-15T00:00:00.000Z',
              endDate: '2025-12-15T00:00:00.000Z',
              active: true,
              brand: 'FundedKingdom',
              joined: false,
              optOut: false,
              couponCode: null,
              metadata: null,
            },
            coupon: 'AFF-9D953A04-5549',
            customerName: 'Example',
            orderAmount: '500.00',
            commissionAmount: '10.00',
            status: 'CONFIRMED',
            metadata: null,
            date: '2025-10-21T08:07:03.861Z',
          },
        },
      },
    }),
    ApiResponse({
      status: 404,
      description: 'Order not found',
    }),
  );

// Get Commissions endpoint
export const getCommissionsApiOperation = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({
      summary: 'Get affiliate commissions',
      description: `
        Retrieves commissions earned by the affiliate.
        Supports filtering by campaign and pagination.
      `,
    }),
    ApiQuery({
      name: 'campaignId',
      required: false,
      type: String,
      format: 'uuid',
      description: 'Filter by campaign ID',
    }),
    ApiQuery({
      name: 'take',
      required: false,
      type: Number,
      description: 'Number of records (default: 10)',
    }),
    ApiQuery({
      name: 'skip',
      required: false,
      type: Number,
      description: 'Number to skip (default: 0)',
    }),
    ApiBearerAuth(),
    ApiResponse({
      status: 200,
      description: 'Commissions retrieved successfully',
      schema: {
        $ref: getSchemaPath(CommissionDto),
      },
      examples: {
        success: {
          summary: 'Commission retrieved successfully',
          value: [
            {
              id: 'ddf38d7b-992d-4bb6-af72-675e98413475',
              order: {
                id: '3f4144f1-050e-40cf-86fc-31335c68497f',
                orderNumber: 'ODER11',
                campaign: null,
                coupon: 'AFF-9D953A04-5549',
                customerName: 'Example',
                orderAmount: '500.00',
                commissionAmount: '10.00',
                status: 'CONFIRMED',
                metadata: null,
                date: '2025-10-21T08:07:03.861Z',
              },
              affiliate: {
                id: '9d953a04-f6a2-4476-ace6-8bef12fb3ec0',
                name: 'Sohan',
                email: 'sonu5650@gmail.com',
                country: null,
                region: null,
                socialAccounts: null,
                paymentDetails: null,
                metadata: null,
                joinedCampaigns: [],
                affiliateStatus: 'ACTIVE',
                createdAt: '2025-10-21T06:10:56.875Z',
                updatedAt: '2025-10-21T08:18:00.121Z',
              },
              campaignId: '237b3bb5-ab04-4c85-8df1-fd20194e7e66',
              commissionAmount: '5.00',
              commissionType: 'PERCENTAGE',
              status: 'PENDING',
              approvedAt: '2025-10-21T09:32:55.087Z',
              paidAt: '2025-10-21T09:32:55.087Z',
              paymentReference: 'ref',
              notes: 'na',
            },
            {
              id: 'ddf38d7b-992d-4bb6-af72-675e98413475',
              order: {
                id: '3f4144f1-050e-40cf-86fc-31335c68497f',
                orderNumber: 'ODER11',
                campaign: null,
                coupon: 'AFF-9D953A04-5549',
                customerName: 'Example',
                orderAmount: '500.00',
                commissionAmount: '10.00',
                status: 'CONFIRMED',
                metadata: null,
                date: '2025-10-21T08:07:03.861Z',
              },
              affiliate: {
                id: '9d953a04-f6a2-4476-ace6-8bef12fb3ec0',
                name: 'Sohan',
                email: 'sonu5650@gmail.com',
                country: null,
                region: null,
                socialAccounts: null,
                paymentDetails: null,
                metadata: null,
                joinedCampaigns: [],
                affiliateStatus: 'ACTIVE',
                createdAt: '2025-10-21T06:10:56.875Z',
                updatedAt: '2025-10-21T08:18:00.121Z',
              },
              campaignId: '237b3bb5-ab04-4c85-8df1-fd20194e7e66',
              commissionAmount: '5.00',
              commissionType: 'PERCENTAGE',
              status: 'PENDING',
              approvedAt: '2025-10-21T09:32:55.087Z',
              paidAt: '2025-10-21T09:32:55.087Z',
              paymentReference: 'ref',
              notes: 'na',
            },
          ],
        },
      },
    }),
  );

// Get Commission By ID endpoint
export const getCommissionByIdApiOperation = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({
      summary: 'Get commission details by ID',
      description:
        'Retrieves detailed information about a specific commission.',
    }),
    ApiParam({
      name: 'id',
      type: 'string',
      format: 'uuid',
      description: 'Commission ID',
    }),
    ApiBearerAuth(),
    ApiResponse({
      status: 200,
      description: 'Commission retrieved successfully',
      schema: {
        $ref: getSchemaPath(CommissionDto),
      },
      examples: {
        success: {
          summary: 'Commission retrieved successfully',
          value: {
            id: 'ddf38d7b-992d-4bb6-af72-675e98413475',
            order: {
              id: '3f4144f1-050e-40cf-86fc-31335c68497f',
              orderNumber: 'ODER11',
              campaign: null,
              coupon: 'AFF-9D953A04-5549',
              customerName: 'Example',
              orderAmount: '500.00',
              commissionAmount: '10.00',
              status: 'CONFIRMED',
              metadata: null,
              date: '2025-10-21T08:07:03.861Z',
            },
            affiliate: {
              id: '9d953a04-f6a2-4476-ace6-8bef12fb3ec0',
              name: 'Sohan',
              email: 'sonu5650@gmail.com',
              country: null,
              region: null,
              socialAccounts: null,
              paymentDetails: null,
              metadata: null,
              joinedCampaigns: [],
              affiliateStatus: 'ACTIVE',
              createdAt: '2025-10-21T06:10:56.875Z',
              updatedAt: '2025-10-21T08:18:00.121Z',
            },
            campaignId: '237b3bb5-ab04-4c85-8df1-fd20194e7e66',
            commissionAmount: '5.00',
            commissionType: 'PERCENTAGE',
            status: 'PENDING',
            approvedAt: '2025-10-21T09:32:55.087Z',
            paidAt: '2025-10-21T09:32:55.087Z',
            paymentReference: 'ref',
            notes: 'na',
          },
        },
      },
    }),
    ApiResponse({
      status: 404,
      description: 'Commission not found',
    }),
  );

// Get Me endpoint
export const getMeApiOperation = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiOperation({
      summary: 'Get current affiliate profile',
      description: `
        Retrieves the authenticated affiliate's profile information.
        Returns current user details and account status.
      `,
    }),
    ApiBearerAuth(),
    ApiResponse({
      status: 200,
      description: 'Affiliate profile retrieved successfully',
      schema: {
        $ref: getSchemaPath(AffiliateDto),
      },
      examples: {
        success: {
          summary: 'Successful Affiliate Profile Retrieval',
          value: {
            id: '9d953a04-f6a2-4476-ace6-8bef12fb3ec0',
            name: 'Sohan',
            email: 'sonu5650@gmail.com',
            country: {
              id: '32514d87-9da2-4fc2-a050-f9c7a5c9398d',
              name: 'United State of America',
              code: 'US',
              alpha2Code: 'USA',
              phonecode: '+1',
              icon: null,
            },
            region: null,
            socialAccounts: null,
            paymentDetails: null,
            metadata: null,
            joinedCampaigns: [
              {
                id: '015c6872-e5c4-4369-861f-7391bcfa9038',
                affiliate: {
                  id: '9d953a04-f6a2-4476-ace6-8bef12fb3ec0',
                  name: 'Sohan',
                  email: 'sonu5650@gmail.com',
                  country: null,
                  region: null,
                  socialAccounts: null,
                  paymentDetails: null,
                  metadata: null,
                  joinedCampaigns: [],
                  affiliateStatus: 'ACTIVE',
                  createdAt: '2025-10-21T06:10:56.875Z',
                  updatedAt: '2025-10-21T08:18:00.121Z',
                },
                campaign: {
                  id: '237b3bb5-ab04-4c85-8df1-fd20194e7e66',
                  name: 'Demo Cam4',
                  description: 'Cam Description',
                  commissionType: 'PERCENTAGE',
                  commissionValue: '5.00',
                  couponDiscount: '0.00',
                  startDate: '2025-10-15T00:00:00.000Z',
                  endDate: '2025-12-15T00:00:00.000Z',
                  active: true,
                  brand: 'FundedKingdom',
                  joined: false,
                  optOut: false,
                  couponCode: null,
                  metadata: null,
                },
                couponCode: 'AFF-9D953A04-5549',
                joinedAt: '2025-10-21T09:32:55.087Z',
              },
            ],
            affiliateStatus: 'ACTIVE',
            createdAt: '2025-10-21T06:10:56.875Z',
            updatedAt: '2025-10-21T08:18:00.121Z',
          },
        },
      },
    }),
    ApiResponse({
      status: 401,
      description: 'Unauthorized - Authentication required',
    }),
  );
