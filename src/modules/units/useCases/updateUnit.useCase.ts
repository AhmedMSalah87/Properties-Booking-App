import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Unit } from '../entities/unit.entity.js';
import { Repository } from 'typeorm';
import { UpdateUnitDto } from '../dto/updateUnit.dto.js';
import { plainToInstance } from 'class-transformer';
import { UnitResponseDto } from '../dto/unitResponse.dto.js';

@Injectable()
export class UpdateUnitUseCase {
  constructor(
    @InjectRepository(Unit) private readonly unitRepo: Repository<Unit>,
  ) {}

  async execute(unitId: string, data: UpdateUnitDto, userId: string) {
    const unit = await this.unitRepo.findOneByOrFail({
      id: unitId,
      user: { id: userId },
    });
    //check if unit available and no booked before update
    //............

    Object.assign(unit, data);
    await this.unitRepo.save(unit);
    return plainToInstance(UnitResponseDto, unit);
  }
}
