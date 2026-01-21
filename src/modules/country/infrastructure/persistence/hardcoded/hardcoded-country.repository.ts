import { Injectable } from '@nestjs/common';

import { Country } from '../../../domain/entities/country.entity';
import { CountryRepository } from '../../../domain/repositories/country.repository.interface';

@Injectable()
export class HardcodedCountryRepository implements CountryRepository {
  private readonly countries: Country[] = [
    new Country('United States', 'US', { continent: 'North America' }),
    new Country('United Kingdom', 'GB', { continent: 'Europe' }),
    new Country('Germany', 'DE', { continent: 'Europe' }),
    new Country('France', 'FR', { continent: 'Europe' }),
    new Country('Japan', 'JP', { continent: 'Asia' }),
    new Country('Canada', 'CA', { continent: 'North America' }),
    new Country('Australia', 'AU', { continent: 'Oceania' }),
    new Country('Ukraine', 'UA', { continent: 'Europe' }),
  ];

  async findAll(): Promise<Country[]> {
    return Promise.resolve(this.countries);
  }
}
