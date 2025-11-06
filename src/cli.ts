#!/usr/bin/env node
import { CliModule } from './seeders/cli.module';
import { NestFactory } from '@nestjs/core';
import { SeederService } from './seeders/seeder.service';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(CliModule, {
    logger: ['error', 'warn', 'log'],
  });
  const seederService = app.get(SeederService);

  const command = process.argv[2];

  try {
    switch (command) {
      case 'seed:all':
        console.log('🌱 Starting database seeding...');
        await seederService.seedData();
        console.log('✅ Seeding completed successfully!');
        break;
      case 'seed:countries':
        console.log('🌍 Seeding countries...');
        await seederService.seedCountries();
        console.log('✅ Country seeding completed successfully!');
        break;
      case 'clear-and-seed:all':
        console.log('🔄 Clearing and re-seeding all data...');
        await seederService.clearAndSeedData();
        console.log('✅ All data cleared and re-seeded successfully!');
        break;
      case 'clear-and-seed:countries':
        console.log('🔄 Clearing and re-seeding countries...');
        await seederService.clearAndSeedCountries();
        console.log('✅ Countries cleared and re-seeded successfully!');
        break;

      default:
        console.log('Available commands:');
        console.log('  seed:all                          - Run all seeders');
        console.log(
          '  seed:countries                    - Seed only countries',
        );
        console.log('');
        console.log('  clear:all                         - Clear all data');
        console.log(
          '  clear:countries                   - Clear only countries',
        );
        console.log('');
        console.log(
          '  clear-and-seed:all                - Clear and re-seed all data',
        );
        console.log(
          '  clear-and-seed:countries          - Clear and re-seed countries',
        );
        break;
    }
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }

  await app.close();
  process.exit(0);
}

bootstrap();
