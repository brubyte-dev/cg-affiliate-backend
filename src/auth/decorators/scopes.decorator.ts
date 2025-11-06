import { CustomDecorator, SetMetadata } from '@nestjs/common';

export const SCOPES_KEY = 'SCOPES';

// eslint-disable-next-line @typescript-eslint/naming-convention
export function Scopes(...scopes: Array<string>): CustomDecorator {
  return SetMetadata(SCOPES_KEY, scopes);
}
