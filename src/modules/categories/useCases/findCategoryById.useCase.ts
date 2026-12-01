import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { plainToInstance } from 'class-transformer';
import { Category } from '../entities/category.entity.js';
import { CategoryResponseDto } from '../dto/categoryResponse.dto.js';

export class FindCategoryByIdUseCase {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepo: Repository<Category>,
  ) {}

  async execute(id: string) {
    const category = await this.categoryRepo.findOne({
      where: { id },
    });
    return plainToInstance(CategoryResponseDto, category);
  }
}
