import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, ILike, Repository } from 'typeorm';
import { plainToInstance } from 'class-transformer';
import { City } from '../entities/city.entity.js';
import { FindAllCitiesDto } from '../dto/findAllCities.dto.js';
import { CityResponseDto } from '../dto/cityResponse.dto.js';
import { PaginatedResponseDto } from '../../../common/dataAccess/dto/paginatedResponse.dto.js';

@Injectable()
export class FindAllCitiesUseCase {
  constructor(
    @InjectRepository(City)
    private readonly cityRepo: Repository<City>,
  ) {}

  async execute(data: FindAllCitiesDto) {
    const { name, page = 1, limit = 10 } = data;
    const where: FindOptionsWhere<City>[] = [];
    if (name) {
      where.push({ name: ILike(`%${name}%`) });
    }
    const cities = await this.cityRepo.find({
      where: where.length > 0 ? where : undefined, // if no name then return all cities
      skip: (page - 1) * limit,
      take: limit,
    });
    return {
      data: plainToInstance(CityResponseDto, cities), // support array so need to make array of dto
      meta: { limit, page },
    } satisfies PaginatedResponseDto<FindAllCitiesDto>;
  }
}
