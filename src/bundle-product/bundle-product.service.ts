import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BundleProduct } from '../database/entities/bundle-product.entity';
import { CreateBundleProductDto } from './dto/create-bundle-product.dto';
import { UpdateBundleProductDto } from './dto/update-bundle-product.dto';

@Injectable()
export class BundleProductService {
  constructor(
    @InjectRepository(BundleProduct)
    private bundleProductRepository: Repository<BundleProduct>,
  ) {}

  async create(createBundleProductDto: CreateBundleProductDto): Promise<BundleProduct> {
    const bundleProduct = this.bundleProductRepository.create(createBundleProductDto);
    return this.bundleProductRepository.save(bundleProduct);
  }

  async findAll(): Promise<BundleProduct[]> {
    return this.bundleProductRepository.find();
  }

  async findOne(id: number): Promise<BundleProduct> {
    const bundleProduct = await this.bundleProductRepository.findOne({ where: { id } });
    if (!bundleProduct) {
      throw new NotFoundException(`BundleProduct with ID ${id} not found`);
    }
    return bundleProduct;
  }

  async update(id: number, updateBundleProductDto: UpdateBundleProductDto): Promise<BundleProduct> {
    const bundleProduct = await this.findOne(id);
    this.bundleProductRepository.merge(bundleProduct, updateBundleProductDto);
    return this.bundleProductRepository.save(bundleProduct);
  }

  async remove(id: number): Promise<void> {
    const result = await this.bundleProductRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`BundleProduct with ID ${id} not found`);
    }
  }
}