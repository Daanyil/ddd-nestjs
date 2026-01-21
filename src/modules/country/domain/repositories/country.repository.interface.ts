import { Country } from '../entities/country.entity';

export const COUNTRY_REPOSITORY = 'COUNTRY_REPOSITORY';

export interface CountryRepository {
  findAll(): Promise<Country[]>;
}
