import { DataSource, Repository } from 'typeorm';
import { Category } from '/Users/makbar/Documents/Project/sy-outdoor/syo-api/src/database/entities/category.entity';
import { BaseSeeder } from './base.seeder';

export class CategorySeeder extends BaseSeeder {
  async run(dataSource: DataSource): Promise<void> {
    const categoryRepository: Repository<Category> = dataSource.getRepository(Category);

    const categories = [
      {
        name: 'Tenda',
        description: 'Berbagai jenis tenda untuk camping dan acara',
      },
      {
        name: 'Peralatan Masak',
        description: 'Peralatan memasak outdoor',
      },
      {
        name: 'Aksesoris',
        description: 'Aksesoris pendukung camping',
      },
    ];

    for (const categoryData of categories) {
      const existingCategory = await categoryRepository.findOne({
        where: { name: categoryData.name },
      });

      if (!existingCategory) {
        const category = categoryRepository.create(categoryData);
        await categoryRepository.save(category);
        console.log(`✅ Category "${categoryData.name}" created`);
      } else {
        console.log(`⚠️  Category "${categoryData.name}" already exists`);
      }
    }
  }
}