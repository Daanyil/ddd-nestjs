import { Inject, Injectable } from '@nestjs/common';

import { Country } from '../../domain/entities/country.entity';
import type { CountryRepository } from '../../domain/repositories/country.repository.interface';
import { COUNTRY_REPOSITORY } from '../../domain/repositories/country.repository.interface';

@Injectable()
export class FindCountriesUseCase {
  constructor(
    @Inject(COUNTRY_REPOSITORY)
    private readonly countryRepository: CountryRepository,
  ) {}

  async execute(): Promise<Country[]> {
    return this.countryRepository.findAll();
  }
}
