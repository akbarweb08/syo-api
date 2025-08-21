// src/migrations/004-create-bundle-products-table.ts
import { MigrationInterface, QueryRunner, Table, TableForeignKey, TableUnique } from 'typeorm';

export class CreateBundleProductTable1755777676779 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.createTable(
      new Table({
        name: 'bundle_products',
        columns: [
          {
            name: 'id',
            type: 'int',
            isPrimary: true,
            isGenerated: true,
            generationStrategy: 'increment',
          },
          {
            name: 'bundle_id',
            type: 'int',
            isNullable: false,
          },
          {
            name: 'product_id',
            type: 'int',
            isNullable: false,
          },
          {
            name: 'quantity',
            type: 'int',
            default: 1,
            isNullable: false,
          },
          {
            name: 'created_at',
            type: 'timestamp',
            default: 'CURRENT_TIMESTAMP',
          },
        ],
        indices: [
          {
            name: 'idx_bundle_product_unique',
            columnNames: ['bundle_id', 'product_id'],
            isUnique: true, // ✅ pakai unique index (MySQL compatible)
          },
        ],
      }),
    );

    await queryRunner.createForeignKey(
      'bundle_products',
      new TableForeignKey({
        columnNames: ['bundle_id'],
        referencedColumnNames: ['id'],
        referencedTableName: 'products',
        onDelete: 'CASCADE',
      }),
    );

    await queryRunner.createForeignKey(
      'bundle_products',
      new TableForeignKey({
        columnNames: ['product_id'],
        referencedColumnNames: ['id'],
        referencedTableName: 'products',
        onDelete: 'CASCADE',
      }),
    );

   
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    const table = await queryRunner.getTable('bundle_products');
  
    const foreignKeys = table?.foreignKeys ?? [];
    for (const foreignKey of foreignKeys) {
      await queryRunner.dropForeignKey('bundle_products', foreignKey);
    }
  
    await queryRunner.dropTable('bundle_products');
  }
  
}