import { Injectable } from '@nestjs/common';
import { CreateCityDto } from './dto/createCity.dto.js';
import { FindAllCitiesDto } from './dto/findAllCities.dto.js';
import { CreateCityUseCase } from './useCases/createCity.useCase.js';
import { FindAllCitiesUseCase } from './useCases/findAllCities.useCase.js';
import { FindCityByIdUseCase } from './useCases/findCityById.useCase.js';
import { SoftDeleteCityUseCase } from './useCases/softDeleteCity.useCase.js';

@Injectable()
export class CityService {
  constructor(
    private readonly createCityUseCase: CreateCityUseCase,
    private readonly findAllCitiesUseCase: FindAllCitiesUseCase,
    private readonly findCityByIdUseCase: FindCityByIdUseCase,
    private readonly softDeleteCityUseCase: SoftDeleteCityUseCase,
  ) {}

  async createCity(data: CreateCityDto, countryId: string) {
    return this.createCityUseCase.execute(data, countryId);
  }

  async globalSearch(data: FindAllCitiesDto) {
    return this.findAllCitiesUseCase.execute(data);
  }

  async findCityById(id: string) {
    return this.findCityByIdUseCase.execute(id);
  }

  async softDelete(id: string) {
    return this.softDeleteCityUseCase.execute(id);
  }
}
