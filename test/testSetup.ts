import {
  ClassSerializerInterceptor,
  INestApplication,
  VERSION_NEUTRAL,
  ValidationPipe,
  VersioningType,
} from '@nestjs/common';
import { Test, TestingModule, TestingModuleBuilder } from '@nestjs/testing';
import { AppModule } from '../src/app.module';
import { AuthGuard } from '../src/auth/auth.guard';
import { MockAuthGuard } from './__mocks__/auth/auth.guard';

export const createTestingModule = (): TestingModuleBuilder =>
  Test.createTestingModule({ imports: [AppModule] })
    .overrideProvider(AuthGuard)
    .useClass(MockAuthGuard);

export const createTestApp = (module: TestingModule): INestApplication => {
  const app = module.createNestApplication();

  app.enableShutdownHooks();
  app.enableCors();
  app.enableVersioning({
    type: VersioningType.MEDIA_TYPE,
    key: 'v=',
    defaultVersion: VERSION_NEUTRAL,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );
  app.useGlobalInterceptors(
    new ClassSerializerInterceptor(app.get('Reflector'), {
      strategy: 'excludeAll',
    }),
  );

  return app;
};
