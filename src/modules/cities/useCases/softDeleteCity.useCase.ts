import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { City } from '../entities/city.entity.js';

export class SoftDeleteCityUseCase {
  constructor(
    @InjectRepository(City)
    private readonly cityRepo: Repository<City>,
  ) {}

  async execute(id: string) {
    const result = await this.cityRepo.softDelete(id);
    if (result.affected === 0) {
      throw new NotFoundException('City not exists');
    }
    return { id, message: 'City deleted successfully' };
  }
}
