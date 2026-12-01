import { Module } from '@nestjs/common';
import { CityController } from './cities.controller.js';
import { CreateCityUseCase } from './useCases/createCity.useCase.js';
import { FindAllCitiesUseCase } from './useCases/findAllCities.useCase.js';
import { FindCityByIdUseCase } from './useCases/findCityById.useCase.js';
import { SoftDeleteCityUseCase } from './useCases/softDeleteCity.useCase.js';
import { CityService } from './cities.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { City } from './entities/city.entity.js';
import { CountryModule } from '../countries/countries.module.js';

@Module({
  imports: [TypeOrmModule.forFeature([City]), CountryModule],
  controllers: [CityController],
  providers: [
    CityService,
    CreateCityUseCase,
    FindAllCitiesUseCase,
    FindCityByIdUseCase,
    SoftDeleteCityUseCase,
  ],
  exports: [CityService],
})
export class CityModule {}
