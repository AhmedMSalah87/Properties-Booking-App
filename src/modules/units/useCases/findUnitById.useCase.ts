import { InjectRepository } from '@nestjs/typeorm';
import { Unit } from '../entities/unit.entity.js';
import { Repository } from 'typeorm';
import { plainToInstance } from 'class-transformer';
import { UnitDetailsResponseDto } from '../dto/unitDetailsResponse.dto.js';

export class FindUnitByIdUseCase {
  constructor(
    @InjectRepository(Unit) private readonly unitRepo: Repository<Unit>,
  ) {}

  async execute(unitId: string) {
    const unit = await this.unitRepo.findOneOrFail({
      where: { id: unitId },
      relations: { reviews: true },
    });
    return plainToInstance(UnitDetailsResponseDto, unit);
  }
}
