import { Inject, Injectable } from '@nestjs/common';

import { EntityNotFoundException } from '../../../../common/domain/exceptions/domain-exceptions';
import type { UserRepository } from '../../../user/domain/repositories/user.repository.interface';
import { USER_REPOSITORY } from '../../../user/domain/repositories/user.repository.interface';
import { UserId } from '../../../user/domain/value-objects/user-id.vo';
import { Product } from '../../domain/entities/product.entity';
import type { ProductRepository } from '../../domain/repositories/product.repository.interface';
import { PRODUCT_REPOSITORY } from '../../domain/repositories/product.repository.interface';
import { Money } from '../../domain/value-objects/money.vo';
import { CreateProductDto } from '../dtos/create-product.dto';

@Injectable()
export class CreateProductUseCase {
  constructor(
    @Inject(PRODUCT_REPOSITORY)
    private readonly productRepository: ProductRepository,
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepository,
  ) {}

  async execute(dto: CreateProductDto): Promise<Product> {
    const ownerId = new UserId(dto.ownerId);
    const owner = await this.userRepository.findById(ownerId);
    if (!owner) {
      throw new EntityNotFoundException('User', dto.ownerId);
    }

    const price = new Money(dto.amount, dto.currency);
    const product = Product.create(dto.name, price, ownerId);
    await this.productRepository.save(product);

    return product;
  }
}
