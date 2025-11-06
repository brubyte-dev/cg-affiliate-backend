import * as fs from 'fs';
import * as handlebars from 'handlebars';
import { Injectable, Logger } from '@nestjs/common';
import { Config } from '../config';
import { ConfigService } from '@nestjs/config';
import { Resend } from 'resend';

enum EmailTemplate {
  VERIFY_SIGN_UP = 'verify-sign-up',
  FORGOT_PASSWORD = 'forgot-password',
}

@Injectable()
export class ResendService {
  private readonly _logger = new Logger(ResendService.name);
  private _resend: Resend;

  public constructor(private _configService: ConfigService<Config>) {
    this._resend = new Resend(
      this._configService.get('resend.apiKey', { infer: true })!,
    );
  }

  private async _sendEmail(
    template: EmailTemplate,
    subject: string,
    emailAddress: string,
    substitutions: Record<string, string>,
  ): Promise<void> {
    const fromAddress = this._configService.get('resend.fromEmail', {
      infer: true,
    });

    const templatePath = `./src/resend/templates/${template}.html`;
    const templateFile = fs.readFileSync(templatePath, 'utf8').toString();

    const html = handlebars.compile(templateFile)({
      ...substitutions,
      emailAddress,
    });

    await this._resend.emails.send({
      from: fromAddress,
      to: emailAddress,
      subject,
      html,
    });

    this._logger.log(`Sending ${template} email to ${emailAddress}...`);
  }

  public async sendVerifySignUpEmail(
    emailAddress: string,
    name: string,
    code: string,
  ): Promise<void> {
    const frontBaseUrl = this._configService.get('frontend.baseUrl', {
      infer: true,
    });

    const link = `${frontBaseUrl}/signup-verify?email=${encodeURIComponent(
      emailAddress,
    )}&token=${encodeURIComponent(code)}`;
    this._logger.log(`Sending ${link} email to ${emailAddress}...`);

    await this._sendEmail(
      EmailTemplate.VERIFY_SIGN_UP,
      'Verify your email address.',
      emailAddress,
      {
        name,
        link,
      },
    );
  }

  public async sendForgotPasswordEmail(
    emailAddress: string,
    name: string,
    code: string,
  ): Promise<void> {
    const frontBaseUrl = this._configService.get('frontend.baseUrl', {
      infer: true,
    });

    const link = `${frontBaseUrl}/reset-password?email=${encodeURIComponent(
      emailAddress,
    )}&token=${encodeURIComponent(code)}`;

    console.log(`Sending ${link} email to ${emailAddress}...`);

    await this._sendEmail(
      EmailTemplate.FORGOT_PASSWORD,
      'Reset Password.',
      emailAddress,
      {
        name,
        link,
      },
    );
  }
}
