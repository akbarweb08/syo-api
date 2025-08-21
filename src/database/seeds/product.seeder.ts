import { DataSource, Repository } from 'typeorm';
import { Product } from '/Users/makbar/Documents/Project/sy-outdoor/syo-api/src/database/entities/product.entity';
import { Category } from '/Users/makbar/Documents/Project/sy-outdoor/syo-api/src/database/entities/category.entity';
import { BundleProduct } from '/Users/makbar/Documents/Project/sy-outdoor/syo-api/src/database/entities/bundle-product.entity';
import { BaseSeeder } from './base.seeder';

export class ProductSeeder extends BaseSeeder {
  async run(dataSource: DataSource): Promise<void> {
    const productRepository: Repository<Product> = dataSource.getRepository(Product);
    const categoryRepository: Repository<Category> = dataSource.getRepository(Category);
    const bundleProductRepository: Repository<BundleProduct> = dataSource.getRepository(BundleProduct);

    // Get categories
    const tentCategory = await categoryRepository.findOne({
      where: { name: 'Tenda' }
    });
    const cookingCategory = await categoryRepository.findOne({
      where: { name: 'Peralatan Masak' }
    });
    const accessoryCategory = await categoryRepository.findOne({
      where: { name: 'Aksesoris' }
    });

    if (!tentCategory || !cookingCategory || !accessoryCategory) {
      console.log('⚠️  Please seed categories first.');
      return;
    }

    const products = [
      {
        category_id: tentCategory.id,
        name: 'Tenda Dome 4 Orang',
        description: 'Tenda dome kapasitas 4 orang, waterproof',
        price_per_day: 50000,
        stock_quantity: 10,
      },
      {
        category_id: tentCategory.id,
        name: 'Tenda Family 6 Orang',
        description: 'Tenda besar untuk keluarga',
        price_per_day: 75000,
        stock_quantity: 5,
      },
      {
        category_id: cookingCategory.id,
        name: 'Kompor Gas Portable',
        description: 'Kompor gas ringan untuk outdoor',
        price_per_day: 25000,
        stock_quantity: 15,
      },
      {
        category_id: accessoryCategory.id,
        name: 'Sleeping Bag',
        description: 'Sleeping bag hangat dan nyaman',
        price_per_day: 20000,
        stock_quantity: 20,
      },
    ];

    // Create regular products
    const createdProducts: Product[] = [];
    for (const productData of products) {
      const existingProduct = await productRepository.findOne({
        where: { name: productData.name },
      });

      if (!existingProduct) {
        const product = productRepository.create(productData);
        const savedProduct = await productRepository.save(product);
        createdProducts.push(savedProduct);
        console.log(`✅ Product "${productData.name}" created`);
      } else {
        console.log(`⚠️  Product "${productData.name}" already exists`);
        createdProducts.push(existingProduct);
      }
    }

    // Create bundle product
    const bundleExists = await productRepository.findOne({
      where: { name: 'Paket Camping Lengkap' },
    });

    if (!bundleExists && createdProducts.length >= 3) {
      const bundleProduct = productRepository.create({
        category_id: tentCategory.id,
        name: 'Paket Camping Lengkap',
        description: 'Paket tenda + kompor + sleeping bag',
        price_per_day: 120000,
        stock_quantity: 5,
        is_bundle: true,
      });
      const savedBundle = await productRepository.save(bundleProduct);

      // Create bundle items
      const bundleItems = [
        { bundle_id: savedBundle.id, product_id: createdProducts[0].id, quantity: 1 },
        { bundle_id: savedBundle.id, product_id: createdProducts[2].id, quantity: 1 },
        { bundle_id: savedBundle.id, product_id: createdProducts[3].id, quantity: 1 },
      ];

      for (const bundleItem of bundleItems) {
        const bundleProductItem = bundleProductRepository.create(bundleItem);
        await bundleProductRepository.save(bundleProductItem);
      }

      console.log(`✅ Bundle product "Paket Camping Lengkap" created with items`);
    }
  }
}