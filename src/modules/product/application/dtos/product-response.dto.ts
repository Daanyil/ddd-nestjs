import { ApiProperty } from '@nestjs/swagger';

class PriceDto {
  @ApiProperty()
  amount: number;

  @ApiProperty()
  currency: string;
}

export class ProductResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  name: string;

  @ApiProperty({ type: PriceDto })
  price: PriceDto;

  @ApiProperty()
  createdAt: string;
}
