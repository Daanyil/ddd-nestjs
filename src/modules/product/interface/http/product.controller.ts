import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';

import {
  PaginatedResponseDto,
  PaginationQueryDto,
} from '../../../../common/application/dtos/pagination.dto';
import { PaginatedApiResponse } from '../../../../common/interface/http/swagger.utils';
import { CreateProductDto } from '../../application/dtos/create-product.dto';
import { ProductResponseDto } from '../../application/dtos/product-response.dto';
import { toDto as productToDto } from '../../application/mappers/product-dto.mapper';
import { CreateProductUseCase } from '../../application/use-cases/create-product.use-case';
import { FindProductsUseCase } from '../../application/use-cases/find-products.use-case';

@ApiTags('products')
@Controller('products')
export class ProductController {
  constructor(
    private readonly createProductUseCase: CreateProductUseCase,
    private readonly findProductsUseCase: FindProductsUseCase,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create product' })
  async create(@Body() createProductDto: CreateProductDto): Promise<ProductResponseDto> {
    const product = await this.createProductUseCase.execute(createProductDto);
    return productToDto(product);
  }

  @Get()
  @ApiOperation({ summary: 'List products' })
  @PaginatedApiResponse(ProductResponseDto)
  async findAll(
    @Query() query: PaginationQueryDto,
  ): Promise<PaginatedResponseDto<ProductResponseDto>> {
    const result = await this.findProductsUseCase.execute(query);
    return new PaginatedResponseDto(
      result.data.map((product) => productToDto(product)),
      result.total,
      result.page,
      result.limit,
    );
  }
}
