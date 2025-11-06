import { AuthModule } from '../auth/auth.module';
import { Module } from '@nestjs/common';
import { ResendModule } from '../resend/resend.module';
import { SigninController } from './signin.controller';
import { SigninService } from './signin.service';

@Module({
  imports: [AuthModule, ResendModule],
  providers: [SigninService],
  controllers: [SigninController],
})
export class SigninModule {}
