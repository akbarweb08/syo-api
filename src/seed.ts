import { AppDataSource } from './data-source';
import { DatabaseSeeder } from './database/seeds/database.seeder';

async function runSeeders() {
  await AppDataSource.initialize();
  console.log('Data source has been initialized!');

  const databaseSeeder = new DatabaseSeeder();
  await databaseSeeder.run(AppDataSource);

  await AppDataSource.destroy();
  console.log('Data source has been destroyed!');
}

runSeeders().catch((error) => console.error('Seeding failed:', error));
