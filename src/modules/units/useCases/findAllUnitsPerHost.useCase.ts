import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Unit } from '../entities/unit.entity.js';
import { FindOptionsWhere, ILike, Repository } from 'typeorm';
import { plainToInstance } from 'class-transformer';
import { FindAllUnitsDto } from '../dto/findAllUnits.dto.js';
import { PaginatedResponseDto } from '../../../common/dataAccess/dto/paginatedResponse.dto.js';
import { UnitResponseDto } from '../dto/unitResponse.dto.js';

@Injectable()
export class FindAllUnitsPerHostUseCase {
  constructor(
    @InjectRepository(Unit) private readonly unitRepo: Repository<Unit>,
  ) {}

  async execute(hostId: string, data: FindAllUnitsDto) {
    const { title, page = 1, limit = 10 } = data;
    const where: FindOptionsWhere<Unit>[] = [{ user: { id: hostId } }];
    if (title) {
      where.push({ title: ILike(`%${title}%`) });
    }
    const units = await this.unitRepo.find({
      where,
      skip: (page - 1) * limit,
      take: limit,
    });
    return {
      data: plainToInstance(UnitResponseDto, units),
      meta: { limit, page },
    } satisfies PaginatedResponseDto<UnitResponseDto>;
  }
}
// FindAllUnitsDto is RequestDTO while UnitResponseDto is ResponseDTO
