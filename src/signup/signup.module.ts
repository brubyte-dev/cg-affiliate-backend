import { Module } from '@nestjs/common';
import { ResendModule } from '../resend/resend.module';
import { SignupController } from './signup.controller';
import { SignupService } from './signup.service';

@Module({
  imports: [ResendModule],
  providers: [SignupService],
  controllers: [SignupController],
})
export class SignupModule {}
