import { UserId } from '../../../user/domain/value-objects/user-id.vo';
import { Product } from '../../domain/entities/product.entity';
import { Money } from '../../domain/value-objects/money.vo';
import { ProductId } from '../../domain/value-objects/product-id.vo';
import { ProductOrmEntity } from '../persistence/typeorm/entities/product.orm-entity';

export function toDomain(ormEntity: ProductOrmEntity): Product {
  const id = new ProductId(ormEntity.id);
  const ownerId = new UserId(ormEntity.ownerId);
  const price = new Money(ormEntity.amount, ormEntity.currency);
  return new Product(id, ormEntity.name, price, ownerId, ormEntity.createdAt);
}

export function toPersistence(product: Product): ProductOrmEntity {
  const ormEntity = new ProductOrmEntity();
  ormEntity.id = product.getId().getValue();
  ormEntity.name = product.getName();
  ormEntity.amount = product.getPrice().getAmount();
  ormEntity.currency = product.getPrice().getCurrency();
  ormEntity.ownerId = product.getOwnerId().getValue();
  ormEntity.createdAt = product.getCreatedAt();
  return ormEntity;
}
