import { Injectable } from '@nestjs/common';
import { CreateCategoryUseCase } from './useCases/createCategory.useCase.js';
import { FindAllCategoriesUseCase } from './useCases/findAllcategories.useCase.js';
import { FindCategoryByIdUseCase } from './useCases/findCategoryById.useCase.js';
import { SoftDeleteCategoryUseCase } from './useCases/softDeleteCategory.useCase.js';
import { CreateCategoryDto } from './dto/createCategory.dto.js';
import { FindAllCategoriesDto } from './dto/findAllCategoris.dto.js';

@Injectable()
export class CategoryService {
  constructor(
    private readonly createCategoryUseCase: CreateCategoryUseCase,
    private readonly findAllCitiesUseCase: FindAllCategoriesUseCase,
    private readonly findCategoryByIdUseCase: FindCategoryByIdUseCase,
    private readonly softDeleteCategoryUseCase: SoftDeleteCategoryUseCase,
  ) {}

  async createCategory(data: CreateCategoryDto) {
    return this.createCategoryUseCase.execute(data);
  }

  async globalSearch(data: FindAllCategoriesDto) {
    return this.findAllCitiesUseCase.execute(data);
  }

  async findCategoryById(id: string) {
    return this.findCategoryByIdUseCase.execute(id);
  }

  async softDelete(id: string) {
    return this.softDeleteCategoryUseCase.execute(id);
  }
}
