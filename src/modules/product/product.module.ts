import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UserModule } from '../user/user.module';
import { CreateProductUseCase } from './application/use-cases/create-product.use-case';
import { FindProductsUseCase } from './application/use-cases/find-products.use-case';
import { PRODUCT_REPOSITORY } from './domain/repositories/product.repository.interface';
import { ProductOrmEntity } from './infrastructure/persistence/typeorm/entities/product.orm-entity';
import { TypeOrmProductRepository } from './infrastructure/persistence/typeorm/repositories/type-orm-product.repository';
import { ProductController } from './interface/http/product.controller';

@Module({
  imports: [UserModule, TypeOrmModule.forFeature([ProductOrmEntity])],
  controllers: [ProductController],
  providers: [
    CreateProductUseCase,
    FindProductsUseCase,
    {
      provide: PRODUCT_REPOSITORY,
      useClass: TypeOrmProductRepository,
    },
  ],
  exports: [PRODUCT_REPOSITORY],
})
// eslint-disable-next-line @typescript-eslint/no-extraneous-class
export class ProductModule {}
