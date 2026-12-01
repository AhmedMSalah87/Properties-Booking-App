import { Module } from '@nestjs/common';
import { CountryCountroller } from './countries.controller.js';
import { CreateCountryUseCase } from './useCases/createCountry.useCase.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Country } from './entities/country.entity.js';
import { CountryService } from './countries.service.js';
import { FindAllCountriesUseCase } from './useCases/findAllCountries.useCase.js';
import { FindCountryByIdUseCase } from './useCases/findCountryById.useCase.js';
import { SoftDeleteCountryUseCase } from './useCases/softDeleteCountry.useCase.js';

@Module({
  imports: [TypeOrmModule.forFeature([Country])],
  controllers: [CountryCountroller],
  providers: [
    CountryService,
    CreateCountryUseCase,
    FindAllCountriesUseCase,
    FindCountryByIdUseCase,
    SoftDeleteCountryUseCase,
  ],
  exports: [CountryService],
})
export class CountryModule {}
