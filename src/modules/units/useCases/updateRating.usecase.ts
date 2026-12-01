import { Injectable } from '@nestjs/common';
import { Unit } from '../entities/unit.entity.js';
import { DataSource, EntityManager, Repository } from 'typeorm';

@Injectable()
export class UpdateRatingUseCase {
  constructor(private readonly dataSource: DataSource) {}

  async execute(
    rating: number,
    unitId: string,
    externalManager?: EntityManager,
  ) {
    // i separated callback function used in transaction alone
    const updateRating = async (manager: EntityManager) => {
      const unit = await manager.findOneOrFail(Unit, {
        where: { id: unitId },
        lock: { mode: 'pessimistic_write' },
      });
      let ratingAvg = unit.ratingAvg ?? 0;
      let ratingCount = unit.ratingCount ?? 0;

      const totalRating = ratingAvg * ratingCount + rating;
      const newRatingCount = ratingCount + 1;
      const newRatingAvg = totalRating / newRatingCount;

      await manager.update(
        Unit,
        { id: unitId },
        { ratingAvg: newRatingAvg, ratingCount: newRatingCount },
      );
    };
    // this delegates transaction to external one
    if (externalManager) {
      return updateRating(externalManager);
    }
    // this applies internal transaction
    return this.dataSource.transaction(updateRating);
  }
}
