import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'Laptop', description: 'The name of the product' })
  @IsString()
  @IsNotEmpty()
  readonly name: string;

  @ApiProperty({ example: 999.99, description: 'The price amount' })
  @IsNumber()
  @Min(0)
  readonly amount: number;

  @ApiProperty({ example: 'USD', description: 'The currency code' })
  @IsString()
  @IsNotEmpty()
  readonly currency: string;

  @ApiProperty({ example: 'uuid-owner-id', description: 'The ID of the user who owns the product' })
  @IsString()
  @IsNotEmpty()
  readonly ownerId: string;
}
