import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { CountrySeeder } from './country.seeder';

@Injectable()
export class SeederService implements OnModuleInit {
  private readonly _logger = new Logger(SeederService.name);

  public constructor(private readonly _countrySeeder: CountrySeeder) {}

  public async onModuleInit(): Promise<void> {
    this._logger.log('Starting application seeders...');
    await this.seedData();
  }

  public async seedData(): Promise<void> {
    try {
      // Run all seeders
      await this._countrySeeder.seed();

      this._logger.log('All seeders completed successfully');
    } catch (error) {
      this._logger.error('Error running seeders:', error);
    }
  }

  public async seedCountries(): Promise<void> {
    try {
      await this._countrySeeder.seed();
      this._logger.log('Country seeding completed successfully');
    } catch (error) {
      this._logger.error('Error seeding countries:', error);
      throw error;
    }
  }

  // Clear methods
  public async clearCountries(): Promise<void> {
    await this._countrySeeder.clear();
  }

  public async clearAll(): Promise<void> {
    await this.clearCountries();
    this._logger.log('Cleared all data');
  }

  // Clear and re-seed methods
  public async clearAndSeedData(): Promise<void> {
    await this.clearAll();
    await this.seedData();
  }

  public async clearAndSeedCountries(): Promise<void> {
    await this.clearCountries();
    await this.seedCountries();
  }
}
