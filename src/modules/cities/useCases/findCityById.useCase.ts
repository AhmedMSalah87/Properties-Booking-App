import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { plainToInstance } from 'class-transformer';
import { City } from '../entities/city.entity.js';
import { CityResponseDto } from '../dto/cityResponse.dto.js';

export class FindCityByIdUseCase {
  constructor(
    @InjectRepository(City)
    private readonly cityRepo: Repository<City>,
  ) {}

  async execute(id: string) {
    const city = await this.cityRepo.findOne({
      where: { id },
      relations: { country: true }, // to get country details in cityResponseDto
    });
    return plainToInstance(CityResponseDto, city);
  }
}
