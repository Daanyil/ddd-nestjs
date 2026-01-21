import { Product } from '../entities/product.entity';
import { ProductId } from '../value-objects/product-id.vo';

export const PRODUCT_REPOSITORY = 'PRODUCT_REPOSITORY';

export interface ProductRepository {
  findById(id: ProductId): Promise<Product | null>;
  findAll(limit?: number, offset?: number): Promise<{ data: Product[]; total: number }>;
  save(product: Product): Promise<void>;
  delete(id: ProductId): Promise<void>;
}
