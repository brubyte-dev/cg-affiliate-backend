import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { Controller, Get } from '@nestjs/common';
import {
  HealthCheck,
  HealthCheckResult,
  HealthCheckService,
  HealthIndicatorResult,
  TypeOrmHealthIndicator,
} from '@nestjs/terminus';

import { Public } from '../auth/decorators/public.decorator';

@Controller('health')
@ApiTags('Health')
export class HealthController {
  public constructor(
    private readonly _healthCheckService: HealthCheckService,
    private readonly _typeOrmHealthIndicator: TypeOrmHealthIndicator,
  ) {}

  @Get()
  @Public()
  @HealthCheck()
  @ApiOperation({ summary: 'Check application health' })
  @ApiResponse({ status: 200, description: 'Health check successful' })
  @ApiResponse({ status: 503, description: 'Health check failed' })
  public async check(): Promise<HealthCheckResult> {
    return this._healthCheckService.check([
      (): Promise<HealthIndicatorResult> =>
        this._typeOrmHealthIndicator.pingCheck('database'),
    ]);
  }
}
