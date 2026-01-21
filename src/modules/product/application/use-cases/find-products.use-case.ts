import { Inject, Injectable } from '@nestjs/common';

import { BaseFindUseCase } from '../../../../common/application/use-cases/base-find.use-case';
import { Product } from '../../domain/entities/product.entity';
import type { ProductRepository } from '../../domain/repositories/product.repository.interface';
import { PRODUCT_REPOSITORY } from '../../domain/repositories/product.repository.interface';

@Injectable()
export class FindProductsUseCase extends BaseFindUseCase<Product> {
  constructor(
    @Inject(PRODUCT_REPOSITORY)
    private readonly productRepository: ProductRepository,
  ) {
    super();
  }

  protected getRepository(): ProductRepository {
    return this.productRepository;
  }
}
