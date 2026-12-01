import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { Category } from '../entities/category.entity.js';

export class SoftDeleteCategoryUseCase {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepo: Repository<Category>,
  ) {}

  async execute(id: string) {
    const result = await this.categoryRepo.softDelete(id);
    if (result.affected === 0) {
      throw new NotFoundException('Category not exists');
    }
    return { id, message: 'Category deleted successfully' };
  }
}
