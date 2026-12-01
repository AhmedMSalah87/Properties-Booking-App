import { InjectRepository } from '@nestjs/typeorm';
import { Booking } from '../entities/bookings.entity.js';
import { Repository } from 'typeorm';
import { UpdateBookingDto } from '../dto/updateBooking.dto.js';
import { Injectable, NotFoundException } from '@nestjs/common';
import { CheckAvailabilityUseCase } from './checkAvailability.usecase.js';
import { plainToInstance } from 'class-transformer';
import { BookingResponseDto } from '../dto/bookingResponse.dto.js';
import { BookingStatus } from '../../../common/constants/enums/bookingStatus.enum.js';

@Injectable()
export class UpdateBookingByGuestUseCase {
  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepo: Repository<Booking>,
    private readonly checkAvailabilityUseCase: CheckAvailabilityUseCase,
  ) {}
  async execute(bookingId: string, data: UpdateBookingDto, userId: string) {
    const booking = await this.bookingRepo.findOneOrFail({
      where: {
        id: bookingId,
        guest: { id: userId },
        status: BookingStatus.PENDING,
      },
      relations: { unit: true }, // to get unit in query
    });
    const startDate = data.startDate ?? booking.checkIn;
    const endDate = data.endDate ?? booking.checkOut;
    if (data.startDate || data.endDate) {
      await this.checkAvailabilityUseCase.execute(
        booking.unit.id,
        startDate,
        endDate,
        booking.id,
      );
    }
    Object.assign(booking, data);
    await this.bookingRepo.save(booking);
    return plainToInstance(BookingResponseDto, booking);
  }
}
