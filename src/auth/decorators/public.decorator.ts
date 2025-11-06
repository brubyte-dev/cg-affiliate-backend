import { CustomDecorator, SetMetadata } from '@nestjs/common';

export const PUBLIC_ENDPOINT_KEY = 'isPublic';

// eslint-disable-next-line @typescript-eslint/naming-convention
export function Public(): CustomDecorator {
  return SetMetadata(PUBLIC_ENDPOINT_KEY, true);
}
