import { InjectRepository } from '@nestjs/typeorm';
import { City } from '../entities/city.entity.js';
import { Repository } from 'typeorm';
import { CreateCityDto } from '../dto/createCity.dto.js';
import { NotFoundException } from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { CityResponseDto } from '../dto/cityResponse.dto.js';
import { CountryService } from '../../countries/countries.service.js';

export class CreateCityUseCase {
  constructor(
    @InjectRepository(City) private readonly cityRepo: Repository<City>,
    private readonly countryService: CountryService,
  ) {}

  async execute(data: CreateCityDto, countryId: string) {
    const { name } = data;
    const country = await this.countryService.findCountryById(countryId);
    if (!country) {
      throw new NotFoundException('Country not found');
    }
    const city = await this.cityRepo.save({ name, country });
    return plainToInstance(CityResponseDto, city);
  }
}
