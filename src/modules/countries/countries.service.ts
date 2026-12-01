import { Injectable } from '@nestjs/common';
import { CreateCountryUseCase } from './useCases/createCountry.useCase.js';
import { CreateCountryDto } from './dto/createCountry.dto.js';
import { FindAllCountriesDto } from './dto/findAllCountries.dto.js';
import { FindAllCountriesUseCase } from './useCases/findAllCountries.useCase.js';
import { FindCountryByIdUseCase } from './useCases/findCountryById.useCase.js';
import { SoftDeleteCountryUseCase } from './useCases/softDeleteCountry.useCase.js';

@Injectable()
export class CountryService {
  constructor(
    private readonly createCountryUseCase: CreateCountryUseCase,
    private readonly findAllCountriesUseCase: FindAllCountriesUseCase,
    private readonly findCountryByIdUseCase: FindCountryByIdUseCase,
    private readonly softDeleteCountryUseCase: SoftDeleteCountryUseCase,
  ) {}

  async createCountry(data: CreateCountryDto) {
    return this.createCountryUseCase.execute(data);
  }

  async findAllCountries(data: FindAllCountriesDto) {
    return this.findAllCountriesUseCase.execute(data);
  }

  async findCountryById(id: string) {
    return this.findCountryByIdUseCase.execute(id);
  }

  async softDelete(id: string) {
    return this.softDeleteCountryUseCase.execute(id);
  }
}
