import { Product } from '../../domain/entities/product.entity';
import { ProductResponseDto } from '../dtos/product-response.dto';

export function toDto(product: Product): ProductResponseDto {
  return {
    id: product.getId().getValue(),
    name: product.getName(),
    price: {
      amount: product.getPrice().getAmount(),
      currency: product.getPrice().getCurrency(),
    },
    createdAt: product.getCreatedAt().toISOString(),
  };
}
