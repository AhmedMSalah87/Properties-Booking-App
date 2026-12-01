import { ConflictException, Injectable } from '@nestjs/common';
import { CreateCountryDto } from '../dto/createCountry.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Country } from '../entities/country.entity.js';
import { Repository } from 'typeorm';
import { plainToInstance } from 'class-transformer';
import { CountryResponseDto } from '../dto/countryResponse.dto.js';

@Injectable()
export class CreateCountryUseCase {
  constructor(
    @InjectRepository(Country)
    private readonly countryRepo: Repository<Country>,
  ) {}

  async execute(data: CreateCountryDto) {
    const { name, code } = data;
    const existingCountry = await this.countryRepo.findOne({
      where: { name },
    });
    if (existingCountry) {
      throw new ConflictException('Country already exists');
    }
    const country = await this.countryRepo.save({ name, code });
    return plainToInstance(CountryResponseDto, country);
  }
}
