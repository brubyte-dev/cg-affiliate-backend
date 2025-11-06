import {
  ClassSerializerInterceptor,
  VERSION_NEUTRAL,
  ValidationPipe,
  VersioningType,
} from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { NestFactory } from '@nestjs/core';
import helmet from 'helmet';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);

  app.use(helmet({ contentSecurityPolicy: { directives: {} } }));

  app.enableShutdownHooks();

  app.enableCors({
    origin: [/crossguardfx\.com$/, /localhost:\d+$/, /127\.0\.0\.1:\d+$/],
  });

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
      strategy: 'exposeAll',
    }),
  );
  app.setGlobalPrefix(process.env.APP_ROUTE_PREFIX || '/');

  // Swagger setup
  const config = new DocumentBuilder()
    .setTitle('CrossGuard Affiliate APIs')
    .setDescription('API for CrossGuard Affiliate operations')
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.APP_PORT || 3000;
  await app.listen(port);
  console.log(`🚀 Application is running on: http://localhost:${port}`);
  console.log(
    `📚 Swagger UI is available at: http://localhost:${port}/api/docs`,
  );
}

bootstrap();
