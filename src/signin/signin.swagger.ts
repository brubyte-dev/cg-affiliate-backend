import {
  ApiBody,
  ApiExtraModels,
  ApiOperation,
  ApiResponse,
  ApiTags,
  getSchemaPath,
} from '@nestjs/swagger';
import { AccessTokenDto } from './dtos/access-token.dto';
import { ApiResponseDto } from '../common/dtos/api-response.dto';
import { ForgotPasswordDto } from './dtos/forgot-password.dto';
import { PasswordResetDto } from './dtos/password-reset.dto';
import { RefreshTokenDto } from './dtos/refresh-token.dto';
import { SigninDto } from './dtos/signin.dto';
import { applyDecorators } from '@nestjs/common';

export const signinApiTags = (): ReturnType<typeof ApiTags> =>
  ApiTags('Authentication');

export const signinApiModels = (): ReturnType<typeof ApiExtraModels> =>
  ApiExtraModels(
    SigninDto,
    AccessTokenDto,
    RefreshTokenDto,
    ForgotPasswordDto,
    PasswordResetDto,
    ApiResponseDto,
  );

// Signin endpoint
export const signinApiOperation = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiOperation({
      summary: 'Sign in to Affiliate account',
      description: `
        Authenticates a Affiliate using email and password.
    
        **Response Types:**
        - **Access Token**: Full authentication complete
        - **Refresh Token**: Used to obtain new access tokens
      `,
    }),
    ApiBody({
      type: SigninDto,
      description: 'Affiliate login credentials',
      examples: {
        sample_credential: {
          summary: 'Example credentials',
          description: 'Sample login for an affiliate user',
          value: {
            email: 'affiliate@example.com',
            password: 'SecurePassword123!',
          },
        },
      },
    }),
    ApiResponse({
      status: 200,
      description: 'Authentication successful - Access tokens returned',
      schema: {
        oneOf: [{ $ref: getSchemaPath(AccessTokenDto) }],
      },
      examples: {
        access_granted: {
          summary: 'Access Granted',
          value: {
            accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
            refreshToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
          },
        },
      },
    }),
    ApiResponse({
      status: 400,
      description: 'Bad Request - Invalid credentials or validation errors',
      schema: {
        $ref: getSchemaPath(ApiResponseDto),
      },
      examples: {
        invalid_credentials: {
          summary: 'Invalid Credentials',
          value: {
            message: 'Authentication failed',
            error: 'Invalid email or password',
          },
        },
        validation_error: {
          summary: 'Validation Error',
          value: {
            message: 'Authentication failed',
            error: 'Please provide a valid email address',
          },
        },
      },
    }),
    ApiResponse({
      status: 401,
      description: 'Unauthorized - Authentication failed',
      schema: {
        $ref: getSchemaPath(ApiResponseDto),
      },
      examples: {
        account_locked: {
          summary: 'Account Locked',
          value: {
            message: 'Authentication failed',
            error:
              'Account is temporarily locked due to multiple failed attempts',
          },
        },
        account_suspended: {
          summary: 'Account Suspended',
          value: {
            message: 'Authentication failed',
            error: 'Your account has been suspended. Please contact support',
          },
        },
      },
    }),
    ApiResponse({
      status: 500,
      description: 'Internal Server Error',
      schema: {
        $ref: getSchemaPath(ApiResponseDto),
      },
      examples: {
        server_error: {
          summary: 'Server Error',
          value: {
            message: 'Authentication failed',
            error: 'An unexpected error occurred during signin',
          },
        },
      },
    }),
  );

// Refresh token endpoint
export const refreshTokenApiOperation = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({
      summary: 'Refresh access token',
      description: `
        Generates a new access token using a valid refresh token.
        Used to maintain authentication without requiring re-signin.
        
        **Token Refresh Flow:**
        - Provide valid refresh token
        - Receive new access token and refresh token

        **Usage:**
        - Call before access token expires
        - Use when receiving 401 responses
        - Store new tokens securely
      `,
    }),
    ApiBody({
      type: RefreshTokenDto,
      description: 'Refresh token for generating new access token',
      examples: {
        token_refresh: {
          summary: 'Token Refresh',
          description: 'Refresh access token',
          value: {
            refreshToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
          },
        },
      },
    }),
    ApiResponse({
      status: 200,
      description: 'Token refreshed successfully - New tokens returned',
      schema: {
        $ref: getSchemaPath(AccessTokenDto),
      },
      examples: {
        refresh_success: {
          summary: 'Refresh Successful',
          value: {
            accessToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
            refreshToken: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
          },
        },
      },
    }),
    ApiResponse({
      status: 400,
      description: 'Bad Request - Invalid refresh token format',
      schema: {
        $ref: getSchemaPath(ApiResponseDto),
      },
      examples: {
        invalid_format: {
          summary: 'Invalid Token Format',
          value: {
            message: 'Token refresh failed',
            error: 'Invalid refresh token format',
          },
        },
      },
    }),
    ApiResponse({
      status: 401,
      description: 'Unauthorized - Invalid or expired refresh token',
      schema: {
        $ref: getSchemaPath(ApiResponseDto),
      },
      examples: {
        expired_token: {
          summary: 'Expired Token',
          value: {
            message: 'Token refresh failed',
            error: 'Refresh token has expired',
          },
        },
        blacklisted_token: {
          summary: 'Blacklisted Token',
          value: {
            message: 'Token refresh failed',
            error: 'Refresh token has been revoked',
          },
        },
      },
    }),
    ApiResponse({
      status: 403,
      description: 'Forbidden - Account no longer has access',
      schema: {
        $ref: getSchemaPath(ApiResponseDto),
      },
      examples: {
        account_suspended: {
          summary: 'Account Suspended',
          value: {
            message: 'Token refresh failed',
            error: 'Account access has been suspended',
          },
        },
      },
    }),
  );

// Forgot Password endpoint
export const forgotPasswordApiOperation = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({
      summary: 'Initiate password reset process',
      description: `
        Initiates the password reset process by sending a verification code.
        First step in the password reset flow before setting new password.
        
        **Reset Flow:**
        1. Submit email address
        2. Receive reset instructions via email
        3. Use verification code in reset process
        
        **Security Features:**
        - Email verification required
        - Expiring verification codes
      `,
    }),
    ApiBody({
      type: ForgotPasswordDto,
      description: 'Email address for password reset',
      examples: {
        standard_request: {
          summary: 'Standard Request',
          description: 'Request password reset for account',
          value: {
            email: 'affiliate@example.com',
          },
        },
      },
    }),
    ApiResponse({
      status: 200,
      description: 'Reset instructions sent successfully',
      schema: {
        $ref: getSchemaPath(ApiResponseDto),
      },
      examples: {
        instructions_sent: {
          summary: 'Instructions Sent',
          value: {
            message: 'Password reset instructions have been sent to your email',
            error: null,
          },
        },
      },
    }),
    ApiResponse({
      status: 400,
      description: 'Bad Request - Invalid email format',
      schema: {
        $ref: getSchemaPath(ApiResponseDto),
      },
      examples: {
        invalid_email: {
          summary: 'Invalid Email',
          value: {
            message: 'Password reset failed',
            error: 'Please provide a valid email address',
          },
        },
      },
    }),
    ApiResponse({
      status: 404,
      description: 'Not Found - Account does not exist',
      schema: {
        $ref: getSchemaPath(ApiResponseDto),
      },
      examples: {
        account_not_found: {
          summary: 'Account Not Found',
          value: {
            message: 'Password reset failed',
            error: 'No account found with this email address',
          },
        },
      },
    }),
    ApiResponse({
      status: 429,
      description: 'Too Many Requests - Rate limit exceeded',
      schema: {
        $ref: getSchemaPath(ApiResponseDto),
      },
      examples: {
        rate_limited: {
          summary: 'Rate Limited',
          value: {
            message: 'Password reset failed',
            error: 'Too many reset attempts. Please try again later',
          },
        },
      },
    }),
  );

// Password Reset endpoint
export const passwordResetApiOperation = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({
      summary: 'Reset password with reset token',
      description: `
        Resets the merchant password using a valid password reset token.
        Final step in the password reset flow after token verification.
        
        **Reset Process:**
        1. Validate reset token
        2. Verify password requirements
        3. Update password
        4. Invalidate reset token
        
        **Security Features:**
        - One-time use reset tokens
        - Token expiration checking
        - Password strength validation
        - Previous password validation
      `,
    }),
    ApiBody({
      type: PasswordResetDto,
      description: 'Password reset data with token',
      examples: {
        standard_reset: {
          summary: 'Standard Reset',
          description: 'Reset password with token',
          value: {
            email: 'affiliate@example.com',
            token: 'reset_token_xyz_123',
            password: 'NewSecurePass123!',
            confirmPassword: 'NewSecurePass123!',
          },
        },
      },
    }),
    ApiResponse({
      status: 200,
      description: 'Password reset successful',
      schema: {
        $ref: getSchemaPath(ApiResponseDto),
      },
      examples: {
        reset_success: {
          summary: 'Reset Success',
          value: {
            message: 'Password has been reset successfully',
            error: null,
          },
        },
      },
    }),
    ApiResponse({
      status: 400,
      description: 'Bad Request - Invalid input or validation errors',
      schema: {
        $ref: getSchemaPath(ApiResponseDto),
      },
      examples: {
        password_mismatch: {
          summary: 'Password Mismatch',
          value: {
            message: 'Password reset failed',
            error: 'New password and confirmation do not match',
          },
        },
        password_requirements: {
          summary: 'Password Requirements',
          value: {
            message: 'Password reset failed',
            error: 'Password does not meet minimum requirements',
          },
        },
      },
    }),
    ApiResponse({
      status: 401,
      description: 'Unauthorized - Invalid or expired reset token',
      schema: {
        $ref: getSchemaPath(ApiResponseDto),
      },
      examples: {
        invalid_token: {
          summary: 'Invalid Token',
          value: {
            message: 'Password reset failed',
            error: 'Invalid or expired reset token',
          },
        },
      },
    }),
  );
