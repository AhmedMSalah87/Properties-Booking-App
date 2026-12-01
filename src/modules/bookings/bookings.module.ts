import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Booking } from './entities/bookings.entity.js';
import { BookingController } from './bookings.controller.js';
import { CheckAvailabilityUseCase } from './usecases/checkAvailability.usecase.js';
import { CalculateBookingTotalUseCase } from './usecases/calculateBookingTotal.usecase.js';
import { CreateBookingUseCase } from './usecases/createBooking.usecase.js';
import { BookingService } from './bookings.service.js';
import { UnitModule } from '../units/units.module.js';
import { IdempotencyModule } from '../../common/idempotency/idempotency.module.js';
import { GetBookingByIdUseCase } from './usecases/getBookingById.usecase.js';
import { GetAllBookingsPerGuestUseCase } from './usecases/getAllBookingsPerGuest.usecase.js';
import { CancelBookingByHostUseCase } from './usecases/cancelBookingByHost.usecase.js';

@Module({
  imports: [TypeOrmModule.forFeature([Booking]), UnitModule, IdempotencyModule],
  controllers: [BookingController],
  providers: [
    CheckAvailabilityUseCase,
    CalculateBookingTotalUseCase,
    CreateBookingUseCase,
    GetBookingByIdUseCase,
    GetAllBookingsPerGuestUseCase,
    CancelBookingByHostUseCase,
    BookingService,
  ],
  exports: [BookingService],
})
export class BookingModule {}
