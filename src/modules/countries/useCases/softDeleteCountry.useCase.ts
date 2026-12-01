import { InjectRepository } from '@nestjs/typeorm';
import { Country } from '../entities/country.entity.js';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';

export class SoftDeleteCountryUseCase {
  constructor(
    @InjectRepository(Country)
    private readonly countryRepo: Repository<Country>,
  ) {}

  async execute(id: string) {
    const result = await this.countryRepo.softDelete(id);
    if (result.affected === 0) {
      throw new NotFoundException('Country not exists');
    }
    return { id, message: 'Country deleted successfully' };
  }
}
