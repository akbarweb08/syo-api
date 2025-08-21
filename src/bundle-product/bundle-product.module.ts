import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BundleProductService } from './bundle-product.service';
import { BundleProductController } from './bundle-product.controller';
import { BundleProduct } from '../database/entities/bundle-product.entity';

@Module({
  imports: [TypeOrmModule.forFeature([BundleProduct])],
  providers: [BundleProductService],
  controllers: [BundleProductController],
  exports: [BundleProductService],
})
export class BundleProductModule {}