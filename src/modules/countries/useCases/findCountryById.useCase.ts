import { InjectRepository } from '@nestjs/typeorm';
import { Country } from '../entities/country.entity.js';
import { Repository } from 'typeorm';
import { plainToInstance } from 'class-transformer';
import { CountryResponseDto } from '../dto/countryResponse.dto.js';

export class FindCountryByIdUseCase {
  constructor(
    @InjectRepository(Country)
    private readonly countryRepo: Repository<Country>,
  ) {}

  async execute(id: string) {
    const country = await this.countryRepo.findOne({
      where: { id },
    });
    return plainToInstance(CountryResponseDto, country);
  }
}
