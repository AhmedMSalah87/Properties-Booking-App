import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Query,
} from '@nestjs/common';
import { Authorize } from '../../common/decorators/role.decorator.js';
import { Roles } from '../../common/constants/enums/role.enum.js';
import { CategoryService } from './categories.service.js';
import { CreateCategoryDto } from './dto/createCategory.dto.js';
import { FindAllCategoriesDto } from './dto/findAllCategoris.dto.js';

@Controller('categories')
@Authorize(Roles.ADMIN)
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Post()
  async createCategory(@Body() data: CreateCategoryDto) {
    return await this.categoryService.createCategory(data);
  }

  @Get('/categories/search')
  @Authorize(Roles.ADMIN, Roles.GUEST)
  async globalSearch(@Query() query: FindAllCategoriesDto) {
    return await this.categoryService.globalSearch(query);
  }

  @Get(':id')
  @Authorize(Roles.ADMIN, Roles.GUEST)
  async findCategoryById(@Param('id', ParseUUIDPipe) id: string) {
    return await this.categoryService.findCategoryById(id);
  }

  @Delete(':id')
  async softDelete(@Param('id', ParseUUIDPipe) id: string) {
    return await this.categoryService.softDelete(id);
  }
}
