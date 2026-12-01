import { Review } from '../entities/review.entity.js';
import { DataSource } from 'typeorm';
import { CreateReviewDto } from '../dto/createReview.dto.js';
import { Injectable } from '@nestjs/common';
import { BookingStatus } from '../../../common/constants/enums/bookingStatus.enum.js';
import { Booking } from '../../bookings/entities/bookings.entity.js';
import { UnitService } from '../../units/units.service.js';

@Injectable()
export class CreateReviewUseCase {
  constructor(
    private readonly dataSource: DataSource,
    private readonly unitService: UnitService,
  ) {}

  async execute(guestId: string, bookingId: string, data: CreateReviewDto) {
    await this.dataSource.transaction(async (manager) => {
      const booking = await manager.findOneOrFail(Booking, {
        where: {
          id: bookingId,
          guest: { id: guestId },
          status: BookingStatus.COMPLETED,
        },
        relations: { unit: true },
      });

      const review = await manager.save(Review, {
        booking: { id: booking.id },
        comment: data.comment,
        rating: data.rating,
        guest: { id: guestId },
        unit: { id: booking.unit.id },
      });

      await this.unitService.updateRating(
        review.rating,
        booking.unit.id,
        manager,
      );
    });
  }
}
