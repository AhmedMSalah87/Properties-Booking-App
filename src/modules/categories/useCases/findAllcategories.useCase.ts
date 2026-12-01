import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, ILike, Repository } from 'typeorm';
import { plainToInstance } from 'class-transformer';
import { Category } from '../entities/category.entity.js';
import { FindAllCategoriesDto } from '../dto/findAllCategoris.dto.js';
import { CategoryResponseDto } from '../dto/categoryResponse.dto.js';

@Injectable()
export class FindAllCategoriesUseCase {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepo: Repository<Category>,
  ) {}

  async execute(data: FindAllCategoriesDto) {
    const { name, page = 1, limit = 10 } = data;
    const where: FindOptionsWhere<Category>[] = [];
    if (name) {
      where.push({ name: ILike(`%${name}%`) });
    }
    const categories = await this.categoryRepo.find({
      where: where.length > 0 ? where : undefined, // if no name then return all cities
      skip: (page - 1) * limit,
      take: limit,
    });
    return plainToInstance(CategoryResponseDto, categories); // support array so need to make array of dto
  }
}
