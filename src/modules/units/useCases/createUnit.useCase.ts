import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Unit } from '../entities/unit.entity.js';
import { Repository } from 'typeorm';
import { CreateUnitDto } from '../dto/createUnit.dto.js';
import { CityService } from '../../cities/cities.service.js';
import { CategoryService } from '../../categories/categories.service.js';
import { plainToInstance } from 'class-transformer';
import { UnitResponseDto } from '../dto/unitResponse.dto.js';

@Injectable()
export class CreateUnitUseCase {
  constructor(
    @InjectRepository(Unit) private readonly unitRepo: Repository<Unit>,
    private readonly cityService: CityService,
    private readonly categoryService: CategoryService,
  ) {}

  async execute(data: CreateUnitDto, userId: string) {
    const city = await this.cityService.findCityById(data.cityId);
    if (!city) {
      throw new NotFoundException('City not found');
    }
    const category = await this.categoryService.findCategoryById(
      data.categoryId,
    );
    if (!category) {
      throw new NotFoundException('category not found');
    }

    const unit = await this.unitRepo.save({
      title: data.title,
      description: data.description,
      address: data.address,
      user: { id: userId },
      category: { id: category.id },
      city: { id: city.id },
      costPerDay: String(data.costPerDay),
      roomsCount: data.roomsCount,
      guestsCount: data.guestsCount,
      hasInternetService: data.hasInternetService,
      hasKitchen: data.hasKitchen,
      hasPrivateGarage: data.hasPrivateGarage,
    });
    return plainToInstance(UnitResponseDto, unit);
  }
}
