import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Review } from './entities/review.entity.js';
import { BookingModule } from '../bookings/bookings.module.js';
import { ReviewController } from './reviews.controller.js';
import { ReviewService } from './reviews.service.js';
import { CreateReviewUseCase } from './usecases/createReview.usecase.js';
import { UnitModule } from '../units/units.module.js';

@Module({
  imports: [TypeOrmModule.forFeature([Review]), BookingModule, UnitModule],
  controllers: [ReviewController],
  providers: [ReviewService, CreateReviewUseCase],
  exports: [ReviewService],
})
export class ReviewModule {}
