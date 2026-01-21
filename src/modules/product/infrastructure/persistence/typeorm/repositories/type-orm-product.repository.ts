import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Product } from '../../../../domain/entities/product.entity';
import { ProductRepository } from '../../../../domain/repositories/product.repository.interface';
import { ProductId } from '../../../../domain/value-objects/product-id.vo';
import { toDomain, toPersistence } from '../../../mappers/product.mapper';
import { ProductOrmEntity } from '../entities/product.orm-entity';

@Injectable()
export class TypeOrmProductRepository implements ProductRepository {
  constructor(
    @InjectRepository(ProductOrmEntity)
    private readonly repository: Repository<ProductOrmEntity>,
  ) {}

  async findById(id: ProductId): Promise<Product | null> {
    const ormProduct = await this.repository.findOneBy({ id: id.getValue() });
    return ormProduct ? toDomain(ormProduct) : null;
  }

  async findAll(limit?: number, offset?: number): Promise<{ data: Product[]; total: number }> {
    const [ormProducts, total] = await this.repository.findAndCount({
      take: limit,
      skip: offset,
    });
    return {
      data: ormProducts.map((ormProduct) => toDomain(ormProduct)),
      total,
    };
  }

  async save(product: Product): Promise<void> {
    const ormProduct = toPersistence(product);
    await this.repository.save(ormProduct);
  }

  async delete(id: ProductId): Promise<void> {
    await this.repository.delete(id.getValue());
  }
}
