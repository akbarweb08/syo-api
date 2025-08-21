import { DataSource } from 'typeorm';
import { CategorySeeder } from './category.seeder';
import { UserSeeder } from './user.seeder';
import { ProductSeeder } from './product.seeder';

export class DatabaseSeeder {
  async run(dataSource: DataSource): Promise<void> {
    console.log('🌱 Starting database seeding...');

    try {
      // Run seeders in order (categories first, then users, then products)
      await new CategorySeeder().run(dataSource);
      await new UserSeeder().run(dataSource);
      await new ProductSeeder().run(dataSource);

      console.log('✅ Database seeding completed successfully!');
    } catch (error) {
      console.error('❌ Database seeding failed:', error);
      throw error;
    }
  }
}