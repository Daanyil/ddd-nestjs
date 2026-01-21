import { ApiProperty } from '@nestjs/swagger';

import { Country } from '../../domain/entities/country.entity';

export class CountryResponseDto {
  @ApiProperty()
  name: string;

  @ApiProperty()
  code: string;

  @ApiProperty({ required: false })
  data?: Record<string, unknown>;

  static fromDomain(country: Country): CountryResponseDto {
    return {
      name: country.name,
      code: country.code,
      data: country.data,
    };
  }
}
