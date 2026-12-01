import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Country } from '../entities/country.entity.js';
import { FindOptionsWhere, ILike, Repository } from 'typeorm';
import { FindAllCountriesDto } from '../dto/findAllCountries.dto.js';
import { plainToInstance } from 'class-transformer';
import { CountryResponseDto } from '../dto/countryResponse.dto.js';

@Injectable()
export class FindAllCountriesUseCase {
  constructor(
    @InjectRepository(Country)
    private readonly countryRepo: Repository<Country>,
  ) {}

  async execute(data: FindAllCountriesDto) {
    const { name, code, page = 1, limit = 10 } = data;
    const where: FindOptionsWhere<Country>[] = [];
    if (name) {
      where.push({ name: ILike(`%${name}%`) });
    }
    if (code) {
      where.push({ code: ILike(`%${code}%`) });
    }
    const countries = await this.countryRepo.find({
      where: where.length > 0 ? where : undefined, // if no name and code then return all countries
      skip: (page - 1) * limit,
      take: limit,
    });
    return plainToInstance(CountryResponseDto, countries); // support array so need to make array of dto
  }
}
