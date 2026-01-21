import { AggregateRoot } from '../../../../common/domain/aggregate-root';
import { UserId } from '../../../user/domain/value-objects/user-id.vo';
import { Money } from '../value-objects/money.vo';
import { ProductId } from '../value-objects/product-id.vo';

export class Product extends AggregateRoot<ProductId> {
  private name: string;
  private price: Money;
  private readonly ownerId: UserId;

  constructor(id: ProductId, name: string, price: Money, ownerId: UserId, createdAt: Date) {
    super(id, createdAt);
    this.name = name;
    this.price = price;
    this.ownerId = ownerId;
  }

  static create(name: string, price: Money, ownerId: UserId): Product {
    if (!name || name.trim().length === 0) {
      throw new Error('Product name cannot be empty');
    }
    const product = new Product(new ProductId(), name, price, ownerId, new Date());

    // Potential for ProductCreatedEvent here as well

    return product;
  }

  getName(): string {
    return this.name;
  }

  getPrice(): Money {
    return this.price;
  }

  getOwnerId(): UserId {
    return this.ownerId;
  }
}
