import { Controller, Get, UseInterceptors } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

import { TransformInterceptor } from '../../../../common/interceptors/transform.interceptor';
import { CountryResponseDto } from '../../application/dtos/country-response.dto';
import { FindCountriesUseCase } from '../../application/use-cases/find-countries.use-case';

@ApiTags('countries')
@Controller('countries')
@UseInterceptors(TransformInterceptor)
export class CountryController {
  constructor(private readonly findCountriesUseCase: FindCountriesUseCase) {}

  @Get()
  @ApiOperation({ summary: 'Get all countries' })
  @ApiResponse({ status: 200, type: [CountryResponseDto] })
  async findAll(): Promise<CountryResponseDto[]> {
    const countries = await this.findCountriesUseCase.execute();
    return countries.map((country) => CountryResponseDto.fromDomain(country));
  }
}
