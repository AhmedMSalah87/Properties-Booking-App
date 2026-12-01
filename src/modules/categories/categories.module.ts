import { Module } from '@nestjs/common';
import { CategoryController } from './categories.controller.js';
import { CreateCategoryUseCase } from './useCases/createCategory.useCase.js';
import { FindAllCategoriesUseCase } from './useCases/findAllcategories.useCase.js';
import { FindCategoryByIdUseCase } from './useCases/findCategoryById.useCase.js';
import { SoftDeleteCategoryUseCase } from './useCases/softDeleteCategory.useCase.js';
import { CategoryService } from './categories.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Category } from './entities/category.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([Category])],
  controllers: [CategoryController],
  providers: [
    CategoryService,
    CreateCategoryUseCase,
    FindAllCategoriesUseCase,
    FindCategoryByIdUseCase,
    SoftDeleteCategoryUseCase,
  ],
  exports: [CategoryService],
})
export class CategoryModule {}
