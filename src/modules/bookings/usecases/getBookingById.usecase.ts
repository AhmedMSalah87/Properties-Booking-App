import { ForbiddenException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Booking } from '../entities/bookings.entity.js';
import { Repository } from 'typeorm';
import { plainToInstance } from 'class-transformer';
import { BookingResponseDto } from '../dto/bookingResponse.dto.js';

@Injectable()
export class GetBookingByIdUseCase {
  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepo: Repository<Booking>,
  ) {}

  async execute(bookingId: string, userId: string) {
    const booking = await this.bookingRepo.findOneOrFail({
      where: { id: bookingId },
      relations: { guest: true, unit: { user: true } },
    });
    if (booking.guest.id !== userId && booking.unit.user.id !== userId) {
      throw new ForbiddenException(
        'You are not authorized to view this booking',
      );
    }
    return plainToInstance(BookingResponseDto, booking);
  }
}
