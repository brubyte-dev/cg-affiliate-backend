import {
  ApiBody,
  ApiExtraModels,
  ApiOperation,
  ApiResponse,
  ApiTags,
  getSchemaPath,
} from '@nestjs/swagger';
import { ApiResponseDto } from '../common/dtos/api-response.dto';
import { applyDecorators } from '@nestjs/common';

export const signupApiTags = (): ReturnType<typeof ApiTags> =>
  ApiTags('Signup');

export const signupApiModels = (): ReturnType<typeof ApiExtraModels> =>
  ApiExtraModels(ApiResponseDto);

// Signup endpoint
export const signupApiOperation = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiOperation({
      summary: 'Register new affiliate account',
      description: `
        Creates a new affiliate account with email verification.
        
        **Registration Flow:**
        - Submit registration details
        - Receive verification email
        - Verify email to activate account
        
        **Security Features:**
        - Email validation
        - Password strength requirements
        - Duplicate account prevention
      `,
    }),
    ApiBody({
      description: 'Affiliate registration details',
      examples: {
        standard_signup: {
          summary: 'Standard Signup',
          description: 'Register new affiliate account',
          value: {
            email: 'newaffiliate@example.com',
            password: 'SecurePassword123!',
            confirmPassword: 'SecurePassword123!',
            name: 'John Doe',
            isAgreed: true,
            countryId: '32514d87-9da2-4fc2-a050-f9c7a5c9398d',
            region: 'California',
          },
        },
      },
    }),
    ApiResponse({
      status: 201,
      description: 'Account created successfully',
      schema: {
        $ref: getSchemaPath(ApiResponseDto),
      },
      examples: {
        signup_success: {
          summary: 'Signup Successful',
          value: {
            message: 'Account created successfully. Please verify your email',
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
        password_mismatch: {
          summary: 'Password Mismatch',
          value: {
            message: 'Signup failed',
            error: 'Password and confirm password do not match',
          },
        },
        weak_password: {
          summary: 'Weak Password',
          value: {
            message: 'Signup failed',
            error:
              'Password must be at least 8 characters with mixed case and numbers',
          },
        },
        invalid_email: {
          summary: 'Invalid Email',
          value: {
            message: 'Signup failed',
            error: 'Please provide a valid email address',
          },
        },
      },
    }),
    ApiResponse({
      status: 409,
      description: 'Conflict - Account already exists',
      schema: {
        $ref: getSchemaPath(ApiResponseDto),
      },
      examples: {
        duplicate_account: {
          summary: 'Account Exists',
          value: {
            message: 'Signup failed',
            error: 'An account with this email already exists',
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
            message: 'Signup failed',
            error: 'An unexpected error occurred during registration',
          },
        },
      },
    }),
  );

// Verify Email endpoint
export const verifyEmailApiOperation = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiOperation({
      summary: 'Verify email address',
      description: `
        Verifies the affiliate email address using verification token.
        Activates the account after successful verification.
        
        **Verification Process:**
        - Receive verification email
        - Click verification link or enter token
        - Account activated upon success
        
        **Security Features:**
        - Token expiration (24-48 hours)
        - One-time use tokens
        - Account activation tracking
      `,
    }),
    ApiBody({
      description: 'Email verification token',
      examples: {
        verify_email: {
          summary: 'Verify Email',
          description: 'Verify email with token',
          value: {
            email: 'affiliate@example.com',
            token: 'verification_token_xyz_123',
          },
        },
      },
    }),
    ApiResponse({
      status: 200,
      description: 'Email verified successfully',
      schema: {
        $ref: getSchemaPath(ApiResponseDto),
      },
      examples: {
        verification_success: {
          summary: 'Verification Successful',
          value: {
            message: 'Email verified successfully. You can now sign in',
            error: null,
          },
        },
      },
    }),
    ApiResponse({
      status: 400,
      description: 'Bad Request - Invalid token format',
      schema: {
        $ref: getSchemaPath(ApiResponseDto),
      },
      examples: {
        invalid_token: {
          summary: 'Invalid Token',
          value: {
            message: 'Verification failed',
            error: 'Invalid verification token',
          },
        },
      },
    }),
    ApiResponse({
      status: 401,
      description: 'Unauthorized - Token expired or already used',
      schema: {
        $ref: getSchemaPath(ApiResponseDto),
      },
      examples: {
        expired_token: {
          summary: 'Expired Token',
          value: {
            message: 'Verification failed',
            error: 'Verification token has expired',
          },
        },
        already_verified: {
          summary: 'Already Verified',
          value: {
            message: 'Verification failed',
            error: 'Email is already verified',
          },
        },
      },
    }),
    ApiResponse({
      status: 404,
      description: 'Not Found - Account not found',
      schema: {
        $ref: getSchemaPath(ApiResponseDto),
      },
      examples: {
        account_not_found: {
          summary: 'Account Not Found',
          value: {
            message: 'Verification failed',
            error: 'Account not found',
          },
        },
      },
    }),
  );
