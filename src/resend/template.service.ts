import * as fs from 'fs';
import * as path from 'path';
import { Injectable, Logger } from '@nestjs/common';

@Injectable()
export class TemplateService {
  private readonly _logger = new Logger(TemplateService.name);

  private _loadTemplate(templateName: string): string {
    try {
      const templatePath = path.join(
        process.cwd(),
        'src',
        'templates',
        `${templateName}.html`,
      );
      return fs.readFileSync(templatePath, 'utf8');
    } catch (error) {
      this._logger.error(`Failed to load template: ${templateName}`, error);
      throw new Error(`Template ${templateName} not found`);
    }
  }

  public renderTemplate(
    templateName: string,
    variables: Record<string, string | number>,
  ): string {
    let template = this._loadTemplate(templateName);

    // Replace all variables in the template
    Object.entries(variables).forEach(([key, value]) => {
      const regex = new RegExp(`{{${key}}}`, 'g');
      template = template.replace(regex, String(value));
    });

    return template;
  }

  public renderEmailVerification(data: {
    userName: string;
    verifyLink: string;
    companyName: string;
    expirationTime: number;
  }): string {
    return this.renderTemplate('email-verification', data);
  }
}
