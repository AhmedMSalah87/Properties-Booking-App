import { InjectRepository } from '@nestjs/typeorm';
import { QueryFailedError, Repository } from 'typeorm';
import {
  ConflictException,
  InternalServerErrorException,
} from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { DatabaseError } from 'pg';
import { Category } from '../entities/category.entity.js';
import { CreateCategoryDto } from '../dto/createCategory.dto.js';
import { CategoryResponseDto } from '../dto/categoryResponse.dto.js';

export class CreateCategoryUseCase {
  constructor(
    @InjectRepository(Category)
    private readonly categoryRepo: Repository<Category>,
  ) {}

  async execute(data: CreateCategoryDto) {
    const { name, icon } = data;
    try {
      const city = await this.categoryRepo.save({ name, icon: icon ?? null });
      return plainToInstance(CategoryResponseDto, city);
    } catch (error) {
      if (error instanceof QueryFailedError) {
        const pgError = error.driverError as DatabaseError;
        console.error(pgError.detail);
        if (pgError.code === '23505') {
          throw new ConflictException('Category already exists');
        }
        throw new InternalServerErrorException('Database operation failed');
      }
      throw error;
    }
  }
}
