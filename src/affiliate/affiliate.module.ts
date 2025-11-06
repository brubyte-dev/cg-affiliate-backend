import { AffiliateController } from './affiliate.controller';
import { AffiliateService } from './affiliate.service';
import { Module } from '@nestjs/common';

@Module({
  providers: [AffiliateService],
  controllers: [AffiliateController],
  exports: [AffiliateService],
})
export class AffiliateModule {}
