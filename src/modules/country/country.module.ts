import { Module } from '@nestjs/common';

import { FindCountriesUseCase } from './application/use-cases/find-countries.use-case';
import { COUNTRY_REPOSITORY } from './domain/repositories/country.repository.interface';
import { HardcodedCountryRepository } from './infrastructure/persistence/hardcoded/hardcoded-country.repository';
import { CountryController } from './interface/http/country.controller';

@Module({
  controllers: [CountryController],
  providers: [
    FindCountriesUseCase,
    {
      provide: COUNTRY_REPOSITORY,
      useClass: HardcodedCountryRepository,
    },
  ],
  exports: [FindCountriesUseCase],
})
// eslint-disable-next-line @typescript-eslint/no-extraneous-class
export class CountryModule {}
